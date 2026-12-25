import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    w = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        l, r = data[at] - 1, data[at + 1]
        at += 2
        total = 0
        for i in range(l, r):
            top = w[i]
            for j in range(i, r):
                if w[j] < w[i]:
                    break
                if w[j] >= top:
                    top = w[j]
                    total += 1
        print(total)


main()
