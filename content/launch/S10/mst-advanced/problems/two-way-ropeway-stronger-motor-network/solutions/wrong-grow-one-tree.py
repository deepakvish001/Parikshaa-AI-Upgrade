import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a, b = data[1:1 + n], data[1 + n:1 + 2 * n]
    best = {i: max(a[i] + b[0], a[0] + b[i]) for i in range(1, n)}
    total = 0
    while best:
        j = min(best, key=best.get)
        total += best.pop(j)
        for i in best:
            cost = max(a[i] + b[j], a[j] + b[i])
            if cost < best[i]:
                best[i] = cost
    print(total)


main()
