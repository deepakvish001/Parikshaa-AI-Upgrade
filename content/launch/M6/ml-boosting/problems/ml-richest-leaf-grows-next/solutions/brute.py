import sys


def spread(values):
    mean = sum(values) / len(values)
    return sum((v - mean) ** 2 for v in values)


def best_cut(X, y, rows, low):
    found = []
    whole = spread([y[i] for i in rows])
    for j in range(len(X[0])):
        values = sorted(set(X[i][j] for i in rows))
        for a, b in zip(values, values[1:]):
            cut = (a + b) / 2
            left = [y[i] for i in rows if X[i][j] <= cut]
            right = [y[i] for i in rows if X[i][j] > cut]
            if len(left) >= low and len(right) >= low:
                found.append((whole - spread(left) - spread(right), j, cut))
    top = max([f[0] for f in found], default=0.0)
    if top <= 1e-9:
        return None
    return next(f for f in found if f[0] >= top - 1e-9)


def grow(X, y, budget, low, style):
    leaves = [(0, "", list(range(len(y))))]
    opened = []
    free = 1
    while len(leaves) < budget:
        open_now = []
        for number, path, rows in leaves:
            cut = best_cut(X, y, rows, low)
            if cut:
                open_now.append((number, path, rows, cut))
        if not open_now:
            break
        if style == "level":
            pick = min(open_now, key=lambda e: (len(e[1]), e[1]))
        else:
            top = max(e[3][0] for e in open_now)
            pick = min((e for e in open_now if e[3][0] >= top - 1e-9), key=lambda e: e[0])
        number, path, rows, (_, j, cut) = pick
        leaves = [e for e in leaves if e[0] != number]
        leaves.append((free, path + "0", [i for i in rows if X[i][j] <= cut]))
        leaves.append((free + 1, path + "1", [i for i in rows if X[i][j] > cut]))
        free += 2
        opened.append(number)
    return opened, leaves


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, budget, low = (int(x) for x in data[at:at + 4])
        at += 4
        y = [int(x) for x in data[at:at + n]]
        at += n
        X = [[float(x) for x in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        for style in ("richest", "level"):
            opened, leaves = grow(X, y, budget, low, style)
            place = [0] * n
            for number, _, rows in leaves:
                for i in rows:
                    place[i] = number
            print(" ".join(map(str, [len(opened)] + opened)))
            print("%.6f" % sum(spread([y[i] for i in rows]) for _, _, rows in leaves))
            print(" ".join(map(str, place)))


main()
