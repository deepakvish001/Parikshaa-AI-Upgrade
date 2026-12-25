import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    p = data[2:2 + n]
    w = data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    for _ in range(q):
        t, a, b = data[at:at + 3]
        at += 3
        if t == 1:
            w[a - 1] = b
            continue
        best = None
        for s in range(a - 1, b):
            loss = 0
            for i in range(a - 1, b):
                loss += w[i] * abs(p[i] - p[s])
            if best is None or loss < best[0]:
                best = (loss, s + 1)
        print(best[1], best[0])


main()
