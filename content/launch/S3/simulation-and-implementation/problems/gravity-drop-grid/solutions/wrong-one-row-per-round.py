import sys

# Bug: correct but slow. It moves every pebble down by 1 row per round and repeats until
# nothing moves. A pebble that falls 999 rows needs 999 rounds, and every round looks at
# all n * m = 10^6 cells: about 10^9 steps in Python.
def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    g = [list(data[2 + r]) for r in range(n)]
    moved = True
    while moved:
        moved = False
        for r in range(n - 2, -1, -1):
            row, below = g[r], g[r + 1]
            for c in range(m):
                if row[c] == "*" and below[c] == ".":
                    row[c], below[c] = ".", "*"
                    moved = True
    print("\n".join("".join(row) for row in g))


main()
