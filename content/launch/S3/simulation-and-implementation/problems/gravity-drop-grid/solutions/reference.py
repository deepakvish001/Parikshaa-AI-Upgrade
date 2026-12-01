import sys

out = []
g = []


def settle(c, n):
    # Walk column c from the bottom up. land is the lowest row the next pebble can
    # reach: it starts at the floor, jumps above every peg, and rises by 1 per pebble.
    land = n - 1
    for r in range(n - 1, -1, -1):
        cell = g[r][c]
        if cell == "#":
            land = r - 1                                                       # viz: peg
        elif cell == "*":
            g[r][c] = "."
            g[land][c] = "*"
            land -= 1                                                          # viz: fall


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    for r in range(n):
        g.append(list(data[2 + r].decode()))
    for c in range(m):
        settle(c, n)
    for r in range(n):
        out.append("".join(g[r]))
    sys.stdout.write("\n".join(out) + "\n")


main()
