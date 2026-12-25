import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    dial = [next(data) for _ in range(n)]
    for _ in range(q):
        t, l, r = next(data), next(data), next(data)
        if t == 1:
            k = next(data)
            for i in range(l - 1, r):
                dial[i] = (dial[i] + k) % 10
        else:
            total = 0
            for i in range(l - 1, r):
                total += dial[i]
            print(total)


main()
