import sys


def lay_planks(n, m, k):
    # Return the drawing as a list of n strings of length m.
    g = [["."] * m for _ in range(n)]

    def flat(row, left, width):
        g[row][left:left + width] = "-" * width

    def standing(col, top, height):
        for row in range(top, top + height):
            g[row][col] = "|"

    r, s = n % k, m % k
    if min(n, m) < k:
        pass
    elif n < k:
        for row in range(n):
            flat(row, 0, m - s)
    elif m < k:
        for col in range(m):
            standing(col, 0, n - r)
    elif r == 0 or s == 0 or r + s <= k:
        for col in range(m):
            standing(col, 0, n - r)  # viz: tall
        for row in range(n - r, n):
            flat(row, 0, m - s)  # viz: wide
    else:
        for i in range(r):
            flat(i, 0, k)  # viz: top
            flat(k + i, s, k)  # viz: bottom
        for j in range(s):
            standing(k + j, 0, k)  # viz: right
            standing(j, r, k)  # viz: left
        for col in range(m):
            standing(col, k + r, n - k - r)
        for row in range(k + r):
            flat(row, k + s, m - k - s)
    return ["".join(row) for row in g]


def main():
    data = list(map(int, sys.stdin.read().split()))
    out = []
    for i in range(data[0]):
        out += lay_planks(*data[1 + 3 * i:4 + 3 * i])
    print("\n".join(out))


main()
