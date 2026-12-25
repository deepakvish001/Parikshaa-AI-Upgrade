import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a = data[2:2 + n]
    blocked = set()
    for at in range(2 + n, len(data), 2):
        blocked.add((data[at], data[at + 1]))
        blocked.add((data[at + 1], data[at]))
    order = sorted(range(1, n + 1), key=lambda t: a[t - 1])
    total = 0
    for p in range(1, n):
        for q in range(p):
            if (order[p], order[q]) not in blocked:
                total += a[order[p] - 1] + a[order[q] - 1]
                break
        else:
            print(-1)
            return
    print(total)


main()
