import sys


def leaf_columns(X, c):
    out = []
    for x in X:
        d = len(x)
        z = list(x) + [c ** 0.5]
        times, value = {}, {}
        for a in range(d + 1):
            for b in range(d + 1):
                key = (min(a, b), max(a, b))
                times[key] = times.get(key, 0) + 1
                value[key] = z[a] * z[b]
        keys = [(i, i) for i in range(d)]
        keys += [(i, j) for i in range(d) for j in range(i + 1, d)]
        keys += [(i, d) for i in range(d)] + [(d, d)]
        out.append([times[k] ** 0.5 * value[k] for k in keys])
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, c = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            at += d
        for row in leaf_columns(X, c):
            print(" ".join("%.6f" % v for v in row))


main()
