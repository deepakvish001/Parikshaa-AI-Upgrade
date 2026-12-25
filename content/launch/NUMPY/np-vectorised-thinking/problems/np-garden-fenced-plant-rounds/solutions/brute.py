import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c, weeks = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        g = data[at:at + r]
        at += r
        for _ in range(weeks):
            nxt = []
            for i in range(r):
                row = ""
                for j in range(c):
                    near = 0
                    for x in range(max(0, i - 1), min(r, i + 2)):
                        for dy in (-1, 0, 1):
                            if (x, dy) != (i, 0) and g[x][(j + dy) % c] == "#":
                                near += 1
                    here = g[i][j]
                    if here == "X":
                        row += "X"
                    elif (here == "." and near == 3) or (here == "#" and 2 <= near <= 4):
                        row += "#"
                    else:
                        row += "."
                nxt.append(row)
            g = nxt
        print("\n".join(g))


main()
