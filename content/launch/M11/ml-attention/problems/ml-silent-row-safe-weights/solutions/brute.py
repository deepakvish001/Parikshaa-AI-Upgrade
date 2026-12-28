import sys
import math


def small_exp(x):
    return math.exp(x) if x > -745 else 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        scores = [[float(x) for x in data[at + i * m:at + i * m + m]] for i in range(n)]
        at += n * m
        keep = [data[at + i * m:at + i * m + m] for i in range(n)]
        at += n * m
        for row, marks in zip(scores, keep):
            kept = sorted(s for s, k in zip(row, marks) if k == "1")
            if not kept:
                print(" ".join(["0.000000"] * m), "silent")
                continue
            loud = kept.pop()
            rest = sum(small_exp(s - loud) for s in kept)
            shown = ["%.6f" % (small_exp(s - loud) / (1 + rest)) if k == "1" else "0.000000" for s, k in zip(row, marks)]
            print(" ".join(shown), "%.9g" % (loud + math.log1p(rest)))


main()
