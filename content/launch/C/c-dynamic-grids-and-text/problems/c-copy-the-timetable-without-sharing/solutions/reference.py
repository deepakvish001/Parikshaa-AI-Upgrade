import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    first = [list(w) for w in data[2:2 + n]]
    copy = [list(row) for row in first]
    p = 2 + n
    for _ in range(q):
        cmd = data[p]
        if cmd in ("set", "old"):
            i, j, c = int(data[p + 1]) - 1, int(data[p + 2]) - 1, data[p + 3]
            p += 4
            table = copy if cmd == "set" else first
            if j < len(table[i]):
                table[i][j] = c
        else:
            i, x = int(data[p + 1]) - 1, int(data[p + 2])
            p += 3
            if cmd == "swap":
                copy[i], copy[x - 1] = copy[x - 1], copy[i]
            elif x < len(copy[i]):
                del copy[i][x:]
    out = ["old"] + ["".join(r) for r in first] + ["new"] + ["".join(r) for r in copy]
    print("\n".join(out))


main()
