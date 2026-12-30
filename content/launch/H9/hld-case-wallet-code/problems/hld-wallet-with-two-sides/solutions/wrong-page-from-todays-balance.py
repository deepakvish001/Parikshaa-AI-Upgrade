from bisect import bisect_left


class Ledger:
    def __init__(self, limit, rate):
        self.limit, self.rate = limit, rate
        self.now = {}
        self.entries = {}
        self.used = {}
        self.payments = {}
        self.spent = {}

    def write(self, key, day, request, changes):
        """The only place where money moves: all sides of it, or nothing."""
        assert sum(change for _, change in changes) == 0
        self.used[key] = request
        for name, change in changes:
            if change != 0:
                self.now[name] = self.balance(name) + change
                self.entries.setdefault(name, []).append((day, key, change, self.now[name]))
        return "done"

    def pay(self, key, day, giver, taker, amount):
        request = ("pay", giver, taker, amount)
        if key in self.used:
            return "done" if self.used[key] == request else "clash"
        fee = 0
        if giver != "bank":
            spent = self.spent.get((giver, day), 0) + amount
            if self.balance(giver) < amount:
                return "short"
            if spent > self.limit:
                return "limit"
            self.spent[giver, day] = spent
            fee = amount * self.rate // 1000
        self.payments[key] = [giver, taker, amount, fee, 0]
        return self.write(key, day, request, [(giver, -amount), (taker, amount - fee), ("market", fee)])

    def refund(self, key, day, paid, amount):
        request = ("refund", paid, amount)
        if key in self.used:
            return "done" if self.used[key] == request else "clash"
        if paid not in self.payments:
            return "unknown"
        giver, taker, total, fee, before = self.payments[paid]
        after = before + amount
        if after > total:
            return "over"
        back = fee * after // total - fee * before // total
        if self.balance(taker) < amount - back:
            return "short"
        self.payments[paid][4] = after
        return self.write(key, day, request, [(giver, amount), (taker, back - amount), ("market", -back)])

    def balance(self, name):
        return self.now.get(name, 0)

    def page(self, name, day):
        entries = self.entries.get(name, [])
        at = bisect_left(entries, (day,))
        start = entries[at - 1][3] if at > 0 else 0
        lines = []
        while at < len(entries) and entries[at][0] == day:
            lines.append((entries[at][1], entries[at][2]))
            at += 1
        return self.balance(name) - sum(change for _, change in lines), lines


# ---- The program around your class. ----
def main():
    q = int(input())
    ledger = Ledger(*[int(x) for x in input().split()])
    names = {"bank", "market"}
    for _ in range(q - 1):
        kind, *w = input().split()
        if kind == "pay":
            names.update(w[2:4])
            print(w[0], ledger.pay(w[0], int(w[1]), w[2], w[3], int(w[4])))
        elif kind == "refund":
            print(w[0], ledger.refund(w[0], int(w[1]), w[2], int(w[3])))
        elif kind == "balance":
            print(w[0], ledger.balance(w[0]))
        elif kind == "page":
            start, lines = ledger.page(w[0], int(w[1]))
            print(w[0], start, *[f"{key}:{change:+d}" for key, change in lines])
        else:
            print("total", sum(ledger.balance(name) for name in names))


main()
