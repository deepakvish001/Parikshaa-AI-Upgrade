import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = data[2:2 + r]
    label = {(i, j): i * c + j for i in range(r) for j in range(c) if g[i][j] == "#"}
    changed = True
    while changed:
        changed = False
        for (i, j) in label:
            for p in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if p in label and label[p] < label[(i, j)]:
                    label[(i, j)] = label[p]
                    changed = True
    sizes = {}
    for v in label.values():
        sizes[v] = sizes.get(v, 0) + 1
    print(len(sizes), max(sizes.values(), default=0))


main()
