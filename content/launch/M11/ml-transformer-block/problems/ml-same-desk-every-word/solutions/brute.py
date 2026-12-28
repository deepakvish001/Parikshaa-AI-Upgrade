import sys


def desk_work(words, W1, b1, W2, b2):
    d, h = len(b2), len(b1)
    awake = [False] * h
    out = []
    for x in words:
        mid = []
        for j in range(h):
            v = b1[j]
            for i in range(d):
                v += x[i] * W1[i][j]
            if v > 0:
                awake[j] = True
            else:
                v = 0.0
            mid.append(v)
        out.append([b2[i] + sum(mid[j] * W2[j][i] for j in range(h)) for i in range(d)])
    return out, awake.count(False)


def main():
    lines = iter(sys.stdin.read().split("\n"))

    def table(rows):
        return [[float(v) for v in next(lines).split()] for _ in range(rows)]

    for _ in range(int(next(lines))):
        B, T, d, h = map(int, next(lines).split())
        words = table(B * T)
        W1 = table(d)
        b1 = table(1)[0]
        W2 = table(h)
        b2 = table(1)[0]
        out, asleep = desk_work(words, W1, b1, W2, b2)
        for row in out:
            print(" ".join("%.6f" % v for v in row))
        print(asleep)


main()
