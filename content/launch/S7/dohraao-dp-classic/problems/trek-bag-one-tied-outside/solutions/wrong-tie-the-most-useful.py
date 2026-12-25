import sys


def best_use(W, T, w, v):
    items = list(zip(w, v))
    light = [i for i in range(len(items)) if items[i][0] <= T]
    pick = max(light, key=lambda i: items[i][1]) if light else -1
    row = [0] * (W + 1)
    for i, (x, val) in enumerate(items):
        if i != pick and x <= W:
            row[x:] = [max(a, b + val) for a, b in zip(row[x:], row)]
    return row[W] + (items[pick][1] if pick >= 0 else 0)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W, T = data[:3]
    print(best_use(W, T, data[3::2], data[4::2]))


main()
