import sys


def main():
    words = iter(sys.stdin.read().split())

    def table(rows, cols):
        return [[float(next(words)) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(next(words))):
        n, d, f, o, k = (int(next(words)) for _ in range(5))
        owner = []
        for shed in range(k):
            owner += [shed] * int(next(words))
        b1, b2 = table(1, f)[0], table(1, o)[0]
        X, W1, W2 = table(n, d), table(d, f), table(f, o)
        parts = [[[0.0] * o for _ in range(n)] for _ in range(k)]
        for mid in range(f):
            for i in range(n):
                v = b1[mid]
                for j in range(d):
                    v += X[i][j] * W1[j][mid]
                if v > 0:
                    for c in range(o):
                        parts[owner[mid]][i][c] += v * W2[mid][c]
        print(" ".join("%.6f" % max(abs(v) for row in p for v in row) for p in parts))
        for i in range(n):
            print(" ".join("%.6f" % (sum(p[i][c] for p in parts) + b2[c]) for c in range(o)))
        travelled = 0
        collector = owner[0]
        for shed in range(k):
            if shed != collector:
                if shed in owner:
                    travelled += n * o
                travelled += n * o
        print(travelled)


main()
