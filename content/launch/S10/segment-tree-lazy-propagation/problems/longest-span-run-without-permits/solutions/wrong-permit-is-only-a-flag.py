import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    open_ = [0] * n
    for _ in range(q):
        t, l, r = next(data), next(data), next(data)
        if t == 3:
            best = run = 0
            for i in range(l - 1, r):
                run = run + 1 if open_[i] == 0 else 0
                best = max(best, run)
            print(best)
        else:
            d = 1 if t == 1 else -1
            for i in range(l - 1, r):
                open_[i] = 1 if d == 1 else 0


main()
