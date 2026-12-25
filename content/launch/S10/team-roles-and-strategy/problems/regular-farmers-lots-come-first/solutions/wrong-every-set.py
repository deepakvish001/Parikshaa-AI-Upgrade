import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    d = data[1:n + 1]
    c = data[n + 1:2 * n + 1]
    r = data[2 * n + 1:]
    best = -1
    for mask in range(1 << n):
        chosen = []
        good = True
        for i in range(n):
            if mask >> i & 1:
                chosen.append((c[i], d[i]))
            elif r[i] == 1:
                good = False
        if not good:
            continue
        clock = 0
        for cut, need in sorted(chosen):
            clock += need
            if clock > cut:
                good = False
        if good:
            best = max(best, len(chosen))
    print(best)


main()
