import sys


class Kitty:
    def __init__(self):
        self.index = {}
        self.names = []
        self.balance = {}
        self.carried = {}
        self.bills = []

    def add(self, name):
        if name in self.index:
            return "ERROR exists"
        self.index[name] = len(self.names)
        self.names.append(name)
        self.balance[name] = 0
        self.carried[name] = 0
        return "OK"

    def bill(self, payer, amount, people):
        if payer not in self.index or any(p not in self.index for p in people):
            return "ERROR unknown"
        if len(set(people)) != len(people):
            return "ERROR repeat"
        base, spare = divmod(amount, len(people))
        order = sorted(people, key=lambda p: (self.carried[p], self.index[p]))
        extra = set(order[:spare])
        balance = self.balance
        balance[payer] += amount
        shares = []
        for name in people:
            share = base + (1 if name in extra else 0)
            balance[name] -= share  # viz: share
            shares.append(share)
        for name in extra:
            self.carried[name] += 1
        self.bills.append((payer, amount, people, shares, extra, [True]))
        return "BILL %d %s" % (len(self.bills), " ".join(map(str, shares)))

    def cancel(self, bill_id):
        if bill_id > len(self.bills) or not self.bills[bill_id - 1][5][0]:
            return "ERROR no_bill"
        payer, amount, people, shares, extra, alive = self.bills[bill_id - 1]
        alive[0] = False
        self.balance[payer] -= amount
        for name, share in zip(people, shares):
            self.balance[name] += share
        for name in extra:
            self.carried[name] -= 1
        return "OK"

    def pay(self, a, b, x):
        if a not in self.index or b not in self.index:
            return "ERROR unknown"
        if a == b or -self.balance[a] < x or self.balance[b] < x:
            return "ERROR not_allowed"
        self.balance[a] += x
        self.balance[b] -= x
        return "OK"

    def balance_of(self, name):
        if name not in self.index:
            return "ERROR unknown"
        return str(self.balance[name])

    def top(self):
        worst, who = 0, None
        for name in self.names:
            if self.balance[name] < worst:
                worst, who = self.balance[name], name
        return "NONE" if who is None else "%s %d" % (who, -worst)


def main():
    data = iter(sys.stdin.read().split())
    kitty = Kitty()
    out = []
    for _ in range(int(next(data))):
        command = next(data)
        if command == "ADD":
            out.append(kitty.add(next(data)))
        elif command == "BILL":
            payer, amount, k = next(data), int(next(data)), int(next(data))
            out.append(kitty.bill(payer, amount, [next(data) for _ in range(k)]))
        elif command == "CANCEL":
            out.append(kitty.cancel(int(next(data))))
        elif command == "PAY":
            a, b, x = next(data), next(data), int(next(data))
            out.append(kitty.pay(a, b, x))
        elif command == "BALANCE":
            out.append(kitty.balance_of(next(data)))
        else:
            out.append(kitty.top())
    print("\n".join(out))


main()
