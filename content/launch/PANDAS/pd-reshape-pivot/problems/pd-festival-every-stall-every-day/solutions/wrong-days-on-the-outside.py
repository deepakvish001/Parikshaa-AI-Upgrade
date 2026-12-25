import sys
import pandas as pd


def full_register(receipts):
    totals = receipts.groupby(["stall", "day"])["money"].sum()
    return totals.unstack("stall", fill_value=0).stack().swaplevel()


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        n = int(next(d))
        stalls, days, money = [], [], []
        for _ in range(n):
            stalls.append(next(d))
            days.append(int(next(d)))
            money.append(int(next(d)))
        out = full_register(pd.DataFrame({"stall": stalls, "day": days, "money": money}))
        print(len(out))
        for (stall, day), value in out.items():
            print(stall, day, int(value))


main()
