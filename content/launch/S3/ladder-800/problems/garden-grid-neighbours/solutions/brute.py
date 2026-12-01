import sys

# For every pot, look at EVERY pot of the grid and keep those that touch it: a different
# pot whose row and column each differ by at most 1. No neighbour list, no index tricks.


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        g = data[pos + 2:pos + 2 + n]
        pos += 2 + n
        if n * m > 400:
            sys.exit("brute: grid too big")
        count = 0
        for i in range(n):
            for j in range(m):
                best = True
                for r in range(n):
                    for c in range(m):
                        touch = (r, c) != (i, j) and abs(r - i) <= 1 and abs(c - j) <= 1
                        if touch and int(g[r][c]) >= int(g[i][j]):
                            best = False
                if best:
                    count += 1
        out.append(str(count))
    print("\n".join(out))


main()
