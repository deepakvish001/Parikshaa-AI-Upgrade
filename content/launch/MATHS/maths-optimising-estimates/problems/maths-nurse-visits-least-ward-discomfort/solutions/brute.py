import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, B = data[0], data[1]
    a = data[2:2 + n]
    d = data[2 + n:]
    B = min(B, sum(d))
    best = [0] * (B + 1)
    for w, p in zip(a, d):
        nxt = []
        for used in range(B + 1):
            nxt.append(min(best[used - v] + w * (p - v) ** 2 for v in range(min(p, used) + 1)))
        best = nxt
    print(best[B])


main()
