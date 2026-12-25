import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    low = -(10 ** 9)
    best = low
    for mode in range(3):
        free = [low] * (k + 1)
        run = [low] * (k + 1)
        first = low
        if mode == 0:
            free[0] = 0
        elif mode == 1:
            run[1] = a[0]
        else:
            first = a[0]
        for x in a[1:]:
            nf = [max(f, r) for f, r in zip(free, run)]
            nf[0] = max(nf[0], first)
            run = [low] + [max(run[j], free[j - 1]) + x for j in range(1, k + 1)]
            run[0] = run[0]
            free = nf
            first += x
        if mode == 0:
            best = max(best, free[k], run[k])
        elif mode == 1:
            best = max(best, free[k])
        else:
            best = max(best, run[k])
    print(best)


main()
