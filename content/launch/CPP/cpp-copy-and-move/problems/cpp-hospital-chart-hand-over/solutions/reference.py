import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    k, q = next(it), next(it)
    desk = []
    for i in range(k):
        n, s = next(it), next(it)
        desk.append([i + 1, n, s, {}])
    out = []

    def get(c, p):
        return c[3].get(p, c[2] + p)

    for _ in range(q):
        kind, i = next(it), next(it) - 1
        c = desk[i]
        if kind == 3:
            if c[1]:
                out.append(f"{c[0]} {c[1]} {get(c, 0)} {get(c, c[1] - 1)}")
            else:
                out.append(f"{c[0]} 0 -1 -1")
        elif kind == 4:
            p, v = next(it), next(it)
            if p < c[1]:
                c[3][p] = v
        else:
            j = next(it) - 1
            if kind == 1:
                new = [c[0], c[1], c[2], c[3]]
                desk[i] = [0, 0, 0, {}]
                out.append("stamp moved")
                out.append(f"chart moved {new[0]}")
            else:
                new = [c[0], c[1], c[2], dict(c[3])]
                out.append("stamp copied")
                out.append(f"chart copied {new[0]}")
            desk[j] = new
            out.append(f"{desk[i][0]} {desk[i][1]} {desk[j][0]} {desk[j][1]}")
    out.append("left 0")
    print("\n".join(out))


main()
