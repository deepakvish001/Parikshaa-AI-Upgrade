import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = [[data[1 + r * n + c].decode() for c in range(n)] for r in range(n)]
    # Each row becomes 1 key: its codes joined with a space. The space keeps "1 12" and "11 2" apart.
    rows = {}
    for r in range(n):
        key = " ".join(g[r])
        rows[key] = rows.get(key, 0) + 1  # viz: row
    # Each column, read top to bottom, is built the same way; it pairs with every equal row.
    pairs = 0
    for c in range(n):
        key = " ".join(g[r][c] for r in range(n))
        found = rows.get(key, 0)
        pairs += found  # viz: col
    sys.stdout.write(f"{pairs}\n")


main()
