import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    centres = []
    walked = [0] * (n + 1)
    for j in range(q):
        kind, p, x = data[2 + 3 * j:5 + 3 * j]
        if kind == 1:
            centres.append((p, x))
        for i in range(1, n + 1):
            walked[i] += min(abs(i - c) + e for c, e in centres)
        if kind == 2:
            print(sum(walked[p:x + 1]))


main()
