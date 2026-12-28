import sys
import math


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        m, d, e, p = (int(next(data)) for _ in range(4))
        Q = [[float(next(data)) for _ in range(d)] for _ in range(m)]
        keys, values = [], []
        for _ in range(p):
            c, _j = int(next(data)), int(next(data))
            for _ in range(c):
                keys.append([float(next(data)) for _ in range(d)])
                values.append([float(next(data)) for _ in range(e)])
        for q in Q:
            scores = [sum(x * y for x, y in zip(q, k)) for k in keys]
            top = max(scores)
            weight = [math.exp(s - top) for s in scores]
            total = math.fsum(weight)
            row = [top + math.log(total)]
            for i in range(e):
                row.append(math.fsum(w * v[i] for w, v in zip(weight, values)) / total)
            print(" ".join("%.6f" % x for x in row))


main()
