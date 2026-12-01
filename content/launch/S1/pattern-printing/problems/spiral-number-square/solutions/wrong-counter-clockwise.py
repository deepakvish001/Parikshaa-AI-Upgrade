import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    row = ""
    for j in range(1, n + 1):
        k = min(i, j, n + 1 - i, n + 1 - j)
        lo, hi = k, n + 1 - k
        m = n - 2 * (k - 1)
        s = n * n - m * m + 1
        # walks down the left side first: the spiral turns counter-clockwise
        if j == lo:
            v = s + (i - lo)
        elif i == hi:
            v = s + (m - 1) + (j - lo)
        elif j == hi:
            v = s + 2 * (m - 1) + (hi - i)
        else:
            v = s + 3 * (m - 1) + (hi - j)
        if j > 1:
            row += " "
        row += str(v)
    print(row)
