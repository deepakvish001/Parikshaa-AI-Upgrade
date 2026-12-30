from bisect import bisect_left


class Ledger:
    def __init__(self, limit, rate):
        # TODO: the balances, the entries, the keys that are used up
        pass

    def pay(self, key, day, giver, taker, amount):
        return "done"

    def refund(self, key, day, paid, amount):
        return "done"

    def balance(self, name):
        return 0

    def page(self, name, day):
        return 0, []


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
