import sys


class Wallet:
    def __init__(self):
        self.money = {}
        self.paid = {}

    def open(self, u):
        if u in self.money:
            return "ERR USER_EXISTS"
        self.money[u] = [0, 0]
        return "OK"

    def add(self, u, a):
        if u not in self.money:
            return "ERR NO_USER"
        self.money[u][0] += a
        return "OK"

    def gift(self, u, a):
        if u not in self.money:
            return "ERR NO_USER"
        self.money[u][1] += a
        return "OK"

    def pay(self, p, u, a):
        if p in self.paid:
            return "ERR PAYMENT_EXISTS"
        if u not in self.money:
            return "ERR NO_USER"
        have = self.money[u]
        if have[0] + have[1] < a:
            self.paid[p] = [u, 0, 0]
            return "ERR LOW_BALANCE"
        g = min(a, have[1])
        c = a - g
        have[0] -= c
        have[1] -= g
        self.paid[p] = [u, c, g]
        return f"OK {g} {c}"

    def refund(self, p, a):
        if p not in self.paid:
            return "ERR NO_PAYMENT"
        row = self.paid[p]
        if a > row[1] + row[2]:
            return "ERR TOO_MUCH"
        c = min(a, row[1])
        g = a - c
        row[1] -= c
        row[2] -= g
        have = self.money[row[0]]
        have[0] += c
        have[1] += g
        return f"OK {g} {c}"

    def send(self, u, v, a):
        if u not in self.money or v not in self.money:
            return "ERR NO_USER"
        if u == v:
            return "ERR SAME_USER"
        if self.money[u][0] < a:
            return "ERR LOW_BALANCE"
        self.money[u][0] -= a
        self.money[v][0] += a
        return "OK"

    def balance(self, u):
        if u not in self.money:
            return "ERR NO_USER"
        return f"{self.money[u][0]} {self.money[u][1]}"


def main():
    data = sys.stdin.read().split("\n")
    wallet = Wallet()
    calls = {"OPEN": wallet.open, "ADD": wallet.add, "GIFT": wallet.gift, "PAY": wallet.pay,
             "REFUND": wallet.refund, "SEND": wallet.send, "BALANCE": wallet.balance}
    answers = []
    for i in range(1, int(data[0]) + 1):
        parts = data[i].split()
        answers.append(calls[parts[0]](*map(int, parts[1:])))  # viz: run
    print("\n".join(answers))


main()
