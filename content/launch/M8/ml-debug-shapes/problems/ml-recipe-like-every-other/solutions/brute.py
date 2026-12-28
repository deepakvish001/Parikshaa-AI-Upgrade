import sys
import math


def cosine(p, q):
    a = sum(v * v for v in p)
    b = sum(v * v for v in q)
    if a == 0 or b == 0:
        return 0.0
    return round(sum(u * v for u, v in zip(p, q)) / math.sqrt(a * b), 9)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d = data[at], data[at + 1]
        at += 2
        rows = [data[at + i * d:at + i * d + d] for i in range(n)]
        at += n * d
        for a in range(n):
            pick, best = -1, -5.0
            for b in range(n):
                if b != a:
                    c = cosine(rows[a], rows[b])
                    if c > best:
                        pick, best = b, c
            print(pick, "%.8f" % best)


main()
