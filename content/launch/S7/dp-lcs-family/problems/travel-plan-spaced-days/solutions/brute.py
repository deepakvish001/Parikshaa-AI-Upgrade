import sys


sys.setrecursionlimit(10000)


def go(s, t, lo, hi, k, last):
    if k == len(t):
        return 1
    if k == 0:
        days = range(len(s))
    else:
        days = range(last + lo, min(last + hi + 1, len(s)))
    total = 0
    for i in days:
        if s[i] == t[k]:
            total += go(s, t, lo, hi, k + 1, i)
    return total


def main():
    data = sys.stdin.read().split()
    print(go(data[2], data[3], int(data[0]), int(data[1]), 0, 0) % 1000000007)


main()
