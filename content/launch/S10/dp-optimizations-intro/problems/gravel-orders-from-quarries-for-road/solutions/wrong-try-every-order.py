import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, need = data[0], data[1]
    best = {0: 0}
    for i in range(n):
        lo, hi, fee, rate = data[2 + 4 * i:6 + 4 * i]
        new = dict(best)
        for have, cost in best.items():
            for x in range(lo, hi + 1):
                total = min(need, have + x)
                price = cost + fee + rate * x
                if total not in new or price < new[total]:
                    new[total] = price
        best = new
    print(best.get(need, -1))


main()
