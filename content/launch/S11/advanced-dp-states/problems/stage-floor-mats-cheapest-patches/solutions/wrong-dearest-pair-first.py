import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    h, w = data[0], data[1]
    g = data[2:]
    pairs = []
    for p in range(h * w):
        if g[p] < 0:
            continue
        for q, ok in ((p + 1, p % w + 1 < w), (p + w, p + w < h * w)):
            if ok and g[q] >= 0:
                pairs.append((-(g[p] + g[q]), p, q))
    used = [False] * (h * w)
    for _, p, q in sorted(pairs):
        if not used[p] and not used[q]:
            used[p] = used[q] = True
    print(sum(g[p] for p in range(h * w) if g[p] > 0 and not used[p]))


main()
