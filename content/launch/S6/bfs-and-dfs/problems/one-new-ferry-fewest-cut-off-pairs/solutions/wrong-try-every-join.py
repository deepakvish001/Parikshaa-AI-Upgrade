import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    label = list(range(n))
    changed = True
    while changed:
        changed = False
        for i in range(m):
            a, b = data[2 + 2 * i] - 1, data[3 + 2 * i] - 1
            if label[a] != label[b]:
                label[a] = label[b] = min(label[a], label[b])
                changed = True
    size = {}
    for x in label:
        size[x] = size.get(x, 0) + 1
    sizes = list(size.values())
    base = n * (n - 1) // 2 - sum(z * (z - 1) // 2 for z in sizes)
    best = base
    for i in range(len(sizes)):
        for j in range(i + 1, len(sizes)):
            best = min(best, base - sizes[i] * sizes[j])
    print(best)


main()
