import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    orders = [(data[2 + 2 * i], data[1 + 2 * i]) for i in range(n)]
    best = 0
    for mask in range(1 << n):
        chosen = sorted(orders[i] for i in range(n) if mask >> i & 1)
        clock = 0
        ok = True
        for last, hours in chosen:
            clock += hours
            if clock > last:
                ok = False
                break
        if ok and clock > best:
            best = clock
    print(best)


main()
