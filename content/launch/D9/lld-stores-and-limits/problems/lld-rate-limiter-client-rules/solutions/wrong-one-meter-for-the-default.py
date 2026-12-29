class Meter:
    def try_take(self, now):
        raise NotImplementedError


class Rule:
    def new_meter(self):
        raise NotImplementedError


class FixedMeter(Meter):
    def __init__(self, limit, length):
        self.limit, self.length = limit, length
        self.window, self.used = 0, 0

    def try_take(self, now):
        window = now // self.length
        if window != self.window:
            self.window, self.used = window, 0
        if self.used == self.limit:
            return False
        self.used += 1
        return True


class FixedWindow(Rule):
    def __init__(self, limit, length):
        self.limit, self.length = limit, length

    def new_meter(self):
        return FixedMeter(self.limit, self.length)


class SlidingMeter(Meter):
    def __init__(self, limit, length):
        self.limit, self.length = limit, length
        self.log = []

    def try_take(self, now):
        while self.log and self.log[0] <= now - self.length:
            self.log.pop(0)
        if len(self.log) >= self.limit:
            return False
        self.log.append(now)
        return True


class SlidingLog(Rule):
    def __init__(self, limit, length):
        self.limit, self.length = limit, length

    def new_meter(self):
        return SlidingMeter(self.limit, self.length)


class BucketMeter(Meter):
    def __init__(self, size, every):
        self.size, self.every = size, every
        self.tokens, self.last = size, 0

    def try_take(self, now):
        back = now // self.every - self.last // self.every
        self.tokens = min(self.size, self.tokens + back)
        self.last = now
        if self.tokens == 0:
            return False
        self.tokens -= 1
        return True


class TokenBucket(Rule):
    def __init__(self, size, every):
        self.size, self.every = size, every

    def new_meter(self):
        return BucketMeter(self.size, self.every)


class RateLimiter:
    def __init__(self, default_rule):
        self._default = default_rule
        self._shared = default_rule.new_meter()
        self._own = {}
        self._meters = {}
        self._denied = {}

    def allow(self, client, now):
        if client not in self._meters:
            own = self._own.get(client)
            self._meters[client] = own.new_meter() if own else self._shared
        ok = self._meters[client].try_take(now)
        if not ok:
            self._denied[client] = self.denied(client) + 1
        return ok

    def set_rule(self, client, rule):
        self._own[client] = rule
        self._meters.pop(client, None)

    def clear_rule(self, client):
        if client not in self._own:
            return False
        del self._own[client]
        self._meters.pop(client, None)
        return True

    def denied(self, client):
        return self._denied.get(client, 0)


# ---- The program around your classes. ----
class PauseMeter(Meter):
    def __init__(self, gap):
        self.gap, self.free = gap, 0

    def try_take(self, now):
        if now < self.free:
            return False
        self.free = now + self.gap
        return True


class Pause(Rule):
    def __init__(self, gap):
        self.gap = gap

    def new_meter(self):
        return PauseMeter(self.gap)


def main():
    kinds = {"fixed": FixedWindow, "sliding": SlidingLog, "bucket": TokenBucket, "pause": Pause}
    usual = FixedWindow(2, 10)
    limiters = {"a": RateLimiter(usual), "b": RateLimiter(usual)}
    limiter, rules = limiters["a"], {}
    for _ in range(int(input())):
        name, who, *rest = input().split()
        if name in kinds:
            rules[who] = kinds[name](*map(int, rest))
        elif name == "use":
            limiter = limiters[who]
        elif name == "set":
            limiter.set_rule(who, rules[rest[0]])
        elif name == "denied":
            print(limiter.denied(who))
        else:
            ok = limiter.clear_rule(who) if name == "clear" else limiter.allow(who, int(rest[0]))
            print("yes" if ok else "no")


main()
