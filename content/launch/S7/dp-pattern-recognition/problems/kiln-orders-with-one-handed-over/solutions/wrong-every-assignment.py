import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    orders = sorted([tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(n)], key=lambda o: o[1])
    best = 0
    for choice in product(range(3), repeat=n):
        if choice.count(2) > 1:
            continue
        hours, money, ok = 0, 0, True
        for (t, d, p), where in zip(orders, choice):
            if where == 1:
                hours += t
                ok = ok and hours <= d
                money += p
            elif where == 2:
                ok = ok and t <= d
                money += p
        if ok:
            best = max(best, money)
    print(best)


main()
