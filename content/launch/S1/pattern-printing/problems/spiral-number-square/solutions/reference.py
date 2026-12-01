import sys


def main():
    n = int(sys.stdin.read().split()[0])      # viz: read-n
    for i in range(1, n + 1):
        row = ""
        for j in range(1, n + 1):
            k = min(i, j, n + 1 - i, n + 1 - j)
            lo = k
            hi = n + 1 - k
            m = n - 2 * (k - 1)
            s = n * n - m * m + 1             # viz: ring
            if i == lo:
                v = s + (j - lo)
            elif j == hi:
                v = s + (m - 1) + (i - lo)
            elif i == hi:
                v = s + 2 * (m - 1) + (hi - j)
            else:
                v = s + 3 * (m - 1) + (hi - i)
            if j > 1:                         # viz: value
                row += " "
            row += str(v)
        print(row)                            # viz: row


main()
