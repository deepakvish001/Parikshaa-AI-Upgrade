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


class AuctionHouse:
    def __init__(self, clock, watcher, extra):
        pass  # TODO

    def open(self, item, start, reserve, minutes, rule):
        return False

    def next(self, item):
        return 0

    def price(self, item):
        return 0

    def leader(self, item):
        return ""

    def ends(self, item):
        return 0

    def bid(self, item, name, amount):
        return ""

    def auto_bid(self, item, name, limit):
        return ""

    def stop(self, item, name):
        return False

    def close_ended(self):
        return 0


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
