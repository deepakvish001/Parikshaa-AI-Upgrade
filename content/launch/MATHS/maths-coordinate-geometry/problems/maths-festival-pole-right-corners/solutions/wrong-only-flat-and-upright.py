import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    xs, ys = {}, {}
    for a, b in p:
        xs[a] = xs.get(a, 0) + 1
        ys[b] = ys.get(b, 0) + 1
    total, pole, best = 0, 1, 0
    for i, (a, b) in enumerate(p):
        here = (xs[a] - 1) * (ys[b] - 1)
        total += here
        if here > best:
            pole, best = i + 1, here
    print(total, pole, best)


main()
