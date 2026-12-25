import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, C = next(data), next(data), next(data)
    charge = [next(data) for _ in range(n)]
    for _ in range(q):
        t, l, r = next(data), next(data), next(data)
        if t == 1:
            x = next(data)
            for i in range(l - 1, r):
                charge[i] = max(0, min(C, charge[i] + x))
        else:
            part = charge[l - 1:r]
            print(min(part), max(part))


main()
