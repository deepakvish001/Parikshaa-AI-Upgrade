import sys


def flip(a):
    return [list(col) for col in zip(*a)]


def product(a, b):
    cols = flip(b)
    return [[sum(x * y for x, y in zip(row, col)) for col in cols] for row in a]


def split_tastes(v, w, h, steps, eps):
    for _ in range(steps):
        up = product(flip(w), v)
        down = product(flip(w), product(w, h))
        h = [[h[r][j] * up[r][j] / (down[r][j] + eps) for j in range(len(h[0]))] for r in range(len(h))]
        up = product(v, flip(h))
        down = product(product(w, h), flip(h))
        w = [[w[i][r] * up[i][r] / (down[i][r] + eps) for r in range(len(h))] for i in range(len(w))]
    wh = product(w, h)
    total = sum((x - y) ** 2 for a, b in zip(v, wh) for x, y in zip(a, b))
    return w, h, total ** 0.5


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        head = read().split()
        m, n, k, steps = map(int, head[:4])
        v = [[int(x) for x in read().split()] for _ in range(m)]
        w = [[float(x) for x in read().split()] for _ in range(m)]
        h = [[float(x) for x in read().split()] for _ in range(k)]
        w, h, error = split_tastes(v, w, h, steps, float(head[4]))
        print("%.6f" % error)
        for row in w + h:
            print(" ".join("%.6f" % x for x in row))


main()
