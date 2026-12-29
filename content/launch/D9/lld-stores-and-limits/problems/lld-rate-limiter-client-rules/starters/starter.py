class Meter:
    def try_take(self, now):
        raise NotImplementedError


class Rule:
    def new_meter(self):
        raise NotImplementedError


class FixedWindow(Rule):
    def __init__(self, limit, length):
        pass  # TODO

    def new_meter(self):
        return Meter()


class SlidingLog(Rule):
    def __init__(self, limit, length):
        pass

    def new_meter(self):
        return Meter()


class TokenBucket(Rule):
    def __init__(self, size, every):
        pass

    def new_meter(self):
        return Meter()


class RateLimiter:
    def __init__(self, default_rule):
        pass

    def allow(self, client, now):
        return False

    def set_rule(self, client, rule):
        pass

    def clear_rule(self, client):
        return False

    def denied(self, client):
        return 0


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
