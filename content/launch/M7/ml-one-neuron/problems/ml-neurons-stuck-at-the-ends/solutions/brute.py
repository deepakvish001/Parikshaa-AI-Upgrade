import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, limit = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        shares = []
        for j in range(k):
            stuck = 0
            for i in range(n):
                z = abs(float(data[at + i * k + j]))
                s = 1.0 / (1.0 + math.exp(-z))
                if s * (1.0 - s) < limit:
                    stuck += 1
            shares.append(stuck / n)
        at += n * k
        most = 0
        for j in range(k):
            if shares[j] > shares[most]:
                most = j
        print(" ".join("%.6f" % v for v in shares))
        print(most)


main()
