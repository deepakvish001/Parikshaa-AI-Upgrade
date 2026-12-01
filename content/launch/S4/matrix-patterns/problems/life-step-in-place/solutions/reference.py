import sys


def main():
    data = sys.stdin.read().split()
    n, m, t = int(data[0]), int(data[1]), int(data[2])
    g = [[int(ch) for ch in data[3 + i]] for i in range(n)]
    # bit 0 = the lamp tonight, bit 1 = the lamp tomorrow (filled in during the night)
    for night in range(t):
        for i in range(n):
            up, down = max(0, i - 1), min(n, i + 2)
            for j in range(m):
                lo, hi = max(0, j - 1), min(m, j + 2)
                lit = -(g[i][j] & 1)   # the house itself is not its own neighbour
                for a in range(up, down):
                    for x in g[a][lo:hi]:
                        lit += x & 1   # read bit 0 only: the old state
                if g[i][j] & 1:
                    new = 1 if 2 <= lit <= 4 else 0
                else:
                    new = 1 if lit == 3 else 0
                g[i][j] |= new << 1   # viz: cell
        for i in range(n):
            g[i] = [x >> 1 for x in g[i]]   # bit 1 (tomorrow) becomes the only bit
    out = ["".join(map(str, row)) for row in g]
    sys.stdout.write("\n".join(out) + "\n")


main()
