import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [data[i:i + 4] for i in range(2, 2 + 4 * m, 4)]
    label = list(range(n + 1))
    total = 0
    for u, v, c, s in roads:
        if s:
            total += c
            a, b = label[u], label[v]
            if a != b:
                label = [a if x == b else x for x in label]
    while len(set(label[1:])) > 1:
        best = None
        for u, v, c, s in roads:
            if not s and label[u] != label[v] and (best is None or c < best[0]):
                best = (c, label[u], label[v])
        if best is None:
            print(-1)
            return
        total += best[0]
        label = [best[1] if x == best[2] else x for x in label]
    print(total)


main()
