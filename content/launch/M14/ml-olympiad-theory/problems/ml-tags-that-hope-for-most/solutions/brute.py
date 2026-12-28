import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, beta = int(data[at]), float(data[at + 1])
        p = [float(v) for v in data[at + 2:at + 2 + n]]
        at += 2 + n
        chance = []
        for truth in range(1 << n):
            c = 1.0
            for i in range(n):
                c *= p[i] if truth >> i & 1 else 1 - p[i]
            chance.append(c)
        best, pick = -1.0, 0
        for sent in range(1 << n):
            total = 0.0
            for truth in range(1 << n):
                if sent == 0 and truth == 0:
                    f = 1.0
                else:
                    hit = bin(sent & truth).count("1")
                    f = (1 + beta * beta) * hit / (beta * beta * bin(truth).count("1") + bin(sent).count("1"))
                total += chance[truth] * f
            if total > best:
                best, pick = total, sent
        print("%.9f" % best)
        print(" ".join(str(pick >> i & 1) for i in range(n)))


main()
