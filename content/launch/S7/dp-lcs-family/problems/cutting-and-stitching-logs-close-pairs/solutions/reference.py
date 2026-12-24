import sys


def close_pairs(a, b, d):
    n = len(a)
    width = 2 * d + 1
    prev = [0] * (width + 1)
    for i in range(1, n + 1):
        cur = [0] * (width + 1)
        x = a[i - 1]
        left = prev[0]
        j = i - d
        for k in range(width):
            up = prev[k + 1]
            if up > left:
                left = up
            if 0 < j <= n and b[j - 1] == x and prev[k] >= left:
                left = prev[k] + 1
            cur[k] = left
            j += 1
        cur[width] = left
        prev = cur  # viz: row
    return prev[d]


def main():
    a, b, d = sys.stdin.read().split()
    print(close_pairs(a, b, int(d)))


main()
