import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        W, H, w, h, K, n, m = (int(x) for x in data[at:at + 7])
        alpha, gamma = float(data[at + 7]), float(data[at + 8])
        at += 9
        weight = {}

        def tiles(x, y):
            return [(k, (x + k * w // K) // w, (y + (3 * k % K) * h // K) // h) for k in range(K)]

        def value(x, y):
            return sum(weight.get(tile, 0.0) for tile in tiles(x, y))

        for _ in range(n):
            x, y, r, x2, y2 = (int(q) for q in data[at:at + 5])
            at += 5
            later = 0.0 if x2 == -1 else value(x2, y2)
            step = alpha / K * (r + gamma * later - value(x, y))
            for tile in tiles(x, y):
                weight[tile] = weight.get(tile, 0.0) + step
        for _ in range(m):
            x, y = int(data[at]), int(data[at + 1])
            at += 2
            print("%.6f %d" % (value(x, y), sum(1 for tile in tiles(x, y) if tile in weight)))


main()
