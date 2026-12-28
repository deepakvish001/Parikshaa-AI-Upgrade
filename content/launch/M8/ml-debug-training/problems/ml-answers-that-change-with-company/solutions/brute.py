import sys


def main():
    data = iter(sys.stdin.read().split())
    num = lambda: float(next(data))
    for _ in range(int(next(data))):
        d, h, k = int(next(data)), int(next(data)), int(next(data))
        r = num()
        A = [[num() for _ in range(h)] for _ in range(d)]
        v = [num() for _ in range(h)]
        c = num()
        centre, spread = [0.0] * h, [1.0] * h
        for _ in range(k):
            learning = next(data) == "L"
            n = int(next(data))
            hidden = []
            for _ in range(n):
                x = [num() for _ in range(d)]
                hidden.append([sum(x[i] * A[i][j] for i in range(d)) for j in range(h)])
            if learning:
                for j in range(h):
                    mid = sum(row[j] for row in hidden) / n
                    wide = sum((row[j] - mid) ** 2 for row in hidden) / n
                    centre[j] += r * (mid - centre[j])
                    spread[j] += r * (wide - spread[j])
            else:
                out = []
                for row in hidden:
                    s = c
                    for j in range(h):
                        if row[j] > centre[j]:
                            s += v[j] * (row[j] - centre[j]) / (spread[j] + 0.00001) ** 0.5
                    out.append("%.6f" % s)
                print(" ".join(out))
        print(" ".join("%.6f" % z for z in centre))
        print(" ".join("%.6f" % z for z in spread))


main()
