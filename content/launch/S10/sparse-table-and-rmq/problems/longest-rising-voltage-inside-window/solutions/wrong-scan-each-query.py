import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    v = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        l, r = data[at], data[at + 1]
        at += 2
        best = run = 1
        for i in range(l, r):
            if v[i] > v[i - 1]:
                run += 1
            else:
                run = 1
            if run > best:
                best = run
        print(best)


main()
