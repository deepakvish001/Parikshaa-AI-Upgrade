import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p = data[0], data[1]
    orders = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    orders.sort()
    best = 0
    for mask in range(1 << n):
        k, total, ok = 0, 0, True
        for i in range(n):
            if mask >> i & 1:
                d, v = orders[i]
                k += 1
                total += v
                if d - d // p < k:
                    ok = False
                    break
        if ok:
            best = max(best, total)
    print(best)


main()
