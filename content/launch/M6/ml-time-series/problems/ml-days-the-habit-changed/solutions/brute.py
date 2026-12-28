import sys
from fractions import Fraction


def spread(part):
    middle = Fraction(sum(part), len(part))
    return sum((v - middle) ** 2 for v in part)


def habit_starts(pages, price, stay):
    n = len(pages)
    cost = {(s, e): spread(pages[s:e]) for s in range(n) for e in range(s + stay, n + 1)}
    plans = []
    for mask in range(1 << (n - 1)):
        starts = [0] + [d for d in range(1, n) if mask >> (d - 1) & 1]
        ends = starts[1:] + [n]
        if all(e - s >= stay for s, e in zip(starts, ends)):
            total = sum(cost[p] for p in zip(starts, ends)) + price * (len(starts) - 1)
            plans.append((total, starts))
    low = min(p[0] for p in plans)
    equal = [p for p in plans if p[0] == low]
    total, starts = min(equal, key=lambda p: p[1][::-1])
    return starts, float(total)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, price, stay = [int(v) for v in data[at:at + 3]]
        at += 3
        pages = [int(v) for v in data[at:at + n]]
        at += n
        starts, total = habit_starts(pages, price, stay)
        print(" ".join(map(str, starts)))
        print("%.7f" % total)


main()
