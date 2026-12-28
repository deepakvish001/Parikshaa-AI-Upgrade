import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rate = int(data[at]), float(data[at + 1])
        p = [float(v) for v in data[at + 2:at + 6]]
        every = [int(v) for v in data[at + 6:at + 10]]
        at += 10
        history = []
        for r in range(1, n + 1):
            x, y = float(data[at]), float(data[at + 1])
            at += 2
            a, w, b, c = p
            bent = math.tanh(w * x + b)
            miss = 2 * (a * bent + c - y)
            inner = miss * a * (1 - bent * bent)
            history.append([miss * bent, inner * x, inner, miss])
            for i in range(4):
                if every[i] and r % every[i] == 0:
                    p[i] -= rate * sum(h[i] for h in history[r - every[i]:r])
        left = []
        for i in range(4):
            first = n // every[i] * every[i] if every[i] else 0
            left.append(sum(h[i] for h in history[first:]))
        print(" ".join("%.6f" % v for v in p))
        print(" ".join("%.6f" % v for v in left))


main()
