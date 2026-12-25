import sys


def main():
    data = sys.stdin.read().split()
    r, c, s, h = map(int, data[:4])
    d = [int(x) for x in data[4:]]
    row = [None] * c
    for i in range(r):
        left = None
        for j in range(c):
            options = [p for p in (row[j], left) if p is not None]
            if i == 0 and j == 0:
                options = [(s, [])]
            heat, path = max(options, key=lambda p: p[0])
            path = path + [d[i * c + j]]
            row[j] = left = (min(h, heat + path[-1]), path)
    best = -1
    path = row[-1][1]
    for skip in range(len(path)):
        heat = s
        for k, x in enumerate(path):
            if k != skip:
                heat = min(h, heat + x)
            if heat <= 0:
                break
        if heat > 0:
            best = max(best, heat)
    print(best)


main()
