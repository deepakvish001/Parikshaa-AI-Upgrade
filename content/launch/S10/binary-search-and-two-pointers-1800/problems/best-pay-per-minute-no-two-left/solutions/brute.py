import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    w = data[1:n + 1]
    t = data[n + 1:]
    best = 0
    for mask in range(1, 1 << n):
        if any(not mask >> i & 1 and not mask >> (i + 1) & 1 for i in range(n - 1)):
            continue
        money = sum(w[i] for i in range(n) if mask >> i & 1)
        minutes = sum(t[i] for i in range(n) if mask >> i & 1)
        best = max(best, 100 * money // minutes)
    print(best)


main()
