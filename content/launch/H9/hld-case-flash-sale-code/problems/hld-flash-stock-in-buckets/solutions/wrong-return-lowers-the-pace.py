from collections import deque


class Stock:
    def __init__(self, total, k, keep, pace):
        self.total, self.k, self.keep, self.pace = total, k, keep, pace
        self.lamps = [total // k + (i < total % k) for i in range(k)]
        self.holds = {}
        self.line = deque()
        self.made = 0
        self.paid = set()
        self.second = [-1] * k
        self.handed = [0] * k

    def give_back(self, buyer):
        del self.holds[buyer]
        self.lamps[buyer % self.k] += 1

    def sweep(self, now):
        """Give back every hold that has run out; a number that is no longer the buyer's hold is only dropped."""
        while self.line and self.line[0][0] + self.keep <= now:
            _, number, buyer = self.line.popleft()
            if self.holds.get(buyer) == number:
                self.give_back(buyer)

    def refill(self, home):
        source = self.lamps.index(max(self.lamps))
        moved = (self.lamps[source] + 1) // 2
        self.lamps[source] -= moved
        self.lamps[home] += moved

    def hold(self, now, buyer):
        self.sweep(now)
        if buyer in self.holds or buyer in self.paid:
            return "again"
        if len(self.paid) == self.total:
            return "sold out"
        if len(self.paid) + len(self.holds) == self.total:
            return "wait"
        home = buyer % self.k
        if self.second[home] != now:
            self.second[home], self.handed[home] = now, 0
        if self.handed[home] == self.pace:
            return "busy"
        if self.lamps[home] == 0:
            self.refill(home)
        self.lamps[home] -= 1
        self.handed[home] += 1
        self.made += 1
        self.holds[buyer] = self.made
        self.line.append((now, self.made, buyer))
        return "held"

    def pay(self, now, buyer):
        self.sweep(now)
        if buyer in self.paid:
            return "again"
        if buyer not in self.holds:
            return "no hold"
        del self.holds[buyer]
        self.paid.add(buyer)
        return "paid"

    def cancel(self, now, buyer):
        self.sweep(now)
        if buyer not in self.holds:
            return "no hold"
        self.give_back(buyer)
        if self.second[buyer % self.k] == now and self.handed[buyer % self.k] > 0:
            self.handed[buyer % self.k] -= 1
        return "freed"

    def free(self, now):
        self.sweep(now)
        return list(self.lamps)


# ---- The program around your class. ----
def main():
    q = int(input())
    stock = Stock(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        kind, now, *who = input().split()
        if kind == "free":
            print("free", *stock.free(int(now)))
        else:
            method = {"hold": stock.hold, "pay": stock.pay, "cancel": stock.cancel}[kind]
            print(who[0], method(int(now), int(who[0])))


main()
