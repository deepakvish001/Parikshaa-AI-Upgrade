import sys
from fractions import Fraction


def echo(A, clap, k):
    before, now = None, clap
    for _ in range(k):
        before = now
        now = []
        for row in A:
            total = 0
            for a, b in zip(row, before):
                total += a * b
            now.append(total)
        if not any(now):
            return [0.0] * len(clap), 0.0
    loud = max(abs(v) for v in now)
    old = max(abs(v) for v in before)
    return [v / loud for v in now], loud / (100 * old)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        A = [[int(100 * Fraction(x)) for x in data[at + i * n:at + i * n + n]] for i in range(n)]
        at += n * n
        clap = [int(100 * Fraction(x)) for x in data[at:at + n]]
        at += n
        x, g = echo(A, clap, k)
        print("%.6f" % g)
        print(" ".join("%.6f" % v for v in x))


main()
