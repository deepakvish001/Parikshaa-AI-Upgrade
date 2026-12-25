import sys


def main():
    d = sys.stdin.read().split()
    r, c = int(d[0]), int(d[1])
    g = d[2:2 + r]
    lab = {}
    for i in range(r):
        for j in range(c):
            if g[i][j] != ".":
                lab[(i, j)] = i * c + j
    changed = True
    while changed:
        changed = False
        for (i, j) in lab:
            for p in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)):
                if p in lab and lab[p] < lab[(i, j)]:
                    lab[(i, j)] = lab[p]
                    changed = True
    size, lit = {}, set()
    for (i, j), v in lab.items():
        size[v] = size.get(v, 0) + 1
        if g[i][j] == "L":
            lit.add(v)
    dark = [size[v] for v in size if v not in lit]
    print(len(dark), max(dark, default=0))


main()
