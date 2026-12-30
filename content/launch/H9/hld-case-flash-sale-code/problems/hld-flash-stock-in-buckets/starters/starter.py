from collections import deque


class Stock:
    def __init__(self, total, k, keep, pace):
        # TODO: the buckets, the holds, and who has paid
        pass

    def hold(self, now, buyer):
        return "held"

    def pay(self, now, buyer):
        return "no hold"

    def cancel(self, now, buyer):
        return "no hold"

    def free(self, now):
        return []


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
