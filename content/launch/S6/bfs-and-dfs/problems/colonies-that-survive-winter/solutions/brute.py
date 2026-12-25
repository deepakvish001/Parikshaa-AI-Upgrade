import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, need = data[:3]
    g = data[3:3 + n]
    rest = data[3 + n:]
    label = list(range(n))
    changed = True
    while changed:
        changed = False
        for i in range(m):
            a, b = rest[2 * i] - 1, rest[2 * i + 1] - 1
            if label[a] != label[b]:
                label[a] = label[b] = min(label[a], label[b])
                changed = True
    total = {}
    size = {}
    for i in range(n):
        total[label[i]] = total.get(label[i], 0) + g[i]
        size[label[i]] = size.get(label[i], 0) + 1
    good = [k for k in total if total[k] >= need * size[k]]
    print(len(good), sum(size[k] for k in good))


main()
