import sys
import math


def slope(head, H):
    p = 1
    while 2 * p <= H:
        p *= 2
    if head <= p:
        return math.pow(2, -8 * head / p)
    return math.pow(2, -8 * (2 * (head - p) - 1) / (2 * p))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, m, n = [int(x) for x in data[at:at + 3]]
        at += 3
        for head in range(1, H + 1):
            c = slope(head, H)
            for i in range(m):
                q = n - m + i
                seen = [float(data[at + j]) - c * (q - j) for j in range(q + 1)]
                at += n
                top = max(seen)
                parts = [math.exp(x - top) for x in seen]
                total = sum(parts)
                print(" ".join(["%.6f" % (x / total) for x in parts] + ["0.000000"] * (n - q - 1)))


main()
