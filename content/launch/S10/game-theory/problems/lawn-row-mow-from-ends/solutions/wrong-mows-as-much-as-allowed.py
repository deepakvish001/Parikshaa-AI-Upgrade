import sys


def lost_stretches(a, p, q):
    # a[i]: minutes for patch i. Return the number of stretches the starter loses.
    n = len(a)
    s = [0] * (n + 1)
    for i in range(n):
        s[i + 1] = s[i] + a[i]
    col = [[0] * (n + 1) for _ in range(n + 2)]
    col[n][n] = 1
    total = 0
    lo = hi = n + 1
    for i in range(n - 1, -1, -1):
        while lo > i + 1 and s[lo - 1] >= s[i] + p:
            lo -= 1
        while hi > i + 1 and s[hi - 1] > s[i] + q:
            hi -= 1
        near, far, below, row = col[lo], col[hi], col[i + 1], col[i]
        row[i] = 1
        cnt = [0] * (n + 2)
        cnt[i + 1] = 1
        x = y = i
        for j in range(i + 1, n + 1):
            end = s[j]
            left, right = end - q, end - p
            while s[x] < left and x < j:
                x += 1
            while s[y] <= right:
                y += 1
            k = min(hi - 1, j)
            front = k >= lo and col[k][j] > col[k + 1][j]
            back = y > x and cnt[x + 1] > cnt[x]
            lost = 0 if front or back else 1
            total += lost  # viz: state
            cnt[j + 1] = cnt[j] + lost
            row[j] = below[j] + lost
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(lost_stretches(data[3:], data[1], data[2]))


main()
