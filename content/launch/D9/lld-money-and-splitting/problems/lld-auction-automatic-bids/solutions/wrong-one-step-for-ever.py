class Clock:
    def now(self):
        raise NotImplementedError


class StepRule:
    def step(self, price):
        raise NotImplementedError


class Watcher:
    def outbid(self, item, name, price):
        raise NotImplementedError

    def sold(self, item, name, price):
        raise NotImplementedError

    def unsold(self, item):
        raise NotImplementedError


class Auction:
    def __init__(self, item, start, reserve, end, rule):
        self.item, self._start, self._reserve, self.end, self._rule = item, start, reserve, end, rule
        self.price, self.leader = 0, "-"
        self.is_open = True
        self._step = rule.step(start)
        self._limits = {}

    def next(self):
        return self._start if self.price == 0 else self.price + self._step

    def bid(self, name, amount):
        if name == self.leader:
            return "leading"
        if amount < self.next():
            return "low"
        self.price, self.leader = amount, name
        self._answer()
        return "ok"

    def auto_bid(self, name, limit):
        if limit < self.next():
            return "low"
        self._limits[name] = limit
        self._answer()
        return "ok"

    def stop(self, name):
        return self._limits.pop(name, None) is not None

    def is_sold(self):
        return self.price >= self._reserve

    def _answer(self):
        name = self._who_answers()
        while name is not None:
            self.price, self.leader = self.next(), name
            name = self._who_answers()

    def _who_answers(self):
        need = self.next()
        for name, limit in self._limits.items():
            if name != self.leader and limit >= need:
                return name
        return None


class AuctionHouse:
    def __init__(self, clock, watcher, extra):
        self._clock, self._watcher, self._extra = clock, watcher, extra
        self._auctions = {}

    def open(self, item, start, reserve, minutes, rule):
        if item in self._auctions:
            return False
        self._auctions[item] = Auction(item, start, reserve, self._clock.now() + minutes, rule)
        return True

    def next(self, item):
        return self._auctions[item].next() if item in self._auctions else 0

    def price(self, item):
        return self._auctions[item].price if item in self._auctions else 0

    def leader(self, item):
        return self._auctions[item].leader if item in self._auctions else "-"

    def ends(self, item):
        return self._auctions[item].end if item in self._auctions else 0

    def bid(self, item, name, amount):
        return self._run(item, lambda auction: auction.bid(name, amount))

    def auto_bid(self, item, name, limit):
        return self._run(item, lambda auction: auction.auto_bid(name, limit))

    def stop(self, item, name):
        return item in self._auctions and self._auctions[item].stop(name)

    def close_ended(self):
        now = self._clock.now()
        ended = [a for a in self._auctions.values() if a.is_open and a.end <= now]
        ended.sort(key=lambda a: a.end)
        for auction in ended:
            auction.is_open = False
            if auction.is_sold():
                self._watcher.sold(auction.item, auction.leader, auction.price)
            else:
                self._watcher.unsold(auction.item)
        return len(ended)

    def _run(self, item, act):
        now = self._clock.now()
        auction = self._auctions.get(item)
        if auction is None:
            return "unknown"
        if now >= auction.end:
            return "closed"
        before = auction.leader
        word = act(auction)
        if word == "ok":
            if before not in ("-", auction.leader):
                self._watcher.outbid(item, before, auction.price)
            auction.end = max(auction.end, now + self._extra)
        return word


# ---- The program around your classes. ----
class HandClock(Clock):
    def __init__(self):
        self.time = 0

    def now(self):
        return self.time


class FlatStep(StepRule):
    def __init__(self, x):
        self.x = x

    def step(self, price):
        return self.x


class PercentStep(StepRule):
    def __init__(self, x):
        self.x = x

    def step(self, price):
        return max(1, price * self.x // 100)


class Printer(Watcher):
    def outbid(self, item, name, price):
        print("outbid", item, name, price)

    def sold(self, item, name, price):
        print("sold", item, name, price)

    def unsold(self, item):
        print("unsold", item)


def main():
    q, extra = map(int, input().split())
    clock = HandClock()
    house = AuctionHouse(clock, Printer(), extra)
    ask = {"next": house.next, "price": house.price, "leader": house.leader, "ends": house.ends}
    for _ in range(q):
        name, *a = input().split()
        if name == "time":
            clock.time = int(a[0])
            continue
        if name == "open":
            rule = FlatStep(int(a[5])) if a[4] == "flat" else PercentStep(int(a[5]))
            answer = house.open(a[0], int(a[1]), int(a[2]), int(a[3]), rule)
        elif name == "bid":
            answer = house.bid(a[0], a[1], int(a[2]))
        elif name == "auto":
            answer = house.auto_bid(a[0], a[1], int(a[2]))
        elif name == "stop":
            answer = house.stop(a[0], a[1])
        elif name == "close":
            answer = house.close_ended()
        else:
            answer = ask[name](a[0])
        if isinstance(answer, bool):
            answer = "ok" if answer else "no"
        print(answer)


main()
