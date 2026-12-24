import sys


def least_loss(s, x, r):
    k = 0
    while k < len(x) and x[k] < s:
        k += 1
    at = x[:k] + [s] + x[k:]
    rate = r[:k] + [0] + r[k:]
    m = len(at)
    pre = [0]
    for v in rate:
        pre.append(pre[-1] + v)
    total = pre[m]
    big = 1 << 60
    left = [big] * m
    right = [big] * m
    for i in range(k, -1, -1):
        below_left, below_right = left, right
        left = [big] * m
        right = [big] * m
        for j in range(k, m):
            if i == k and j == k:
                left[j] = right[j] = 0
                continue
            if i < k:
                out = total - pre[j + 1] + pre[i + 1]
                left[j] = min(below_left[j] + 2 * (at[i + 1] - at[i]) * out, below_right[j] + 2 * (at[j] - at[i]) * out)
            if j > k:
                out = total - pre[j] + pre[i]
                right[j] = min(right[j - 1] + (at[j] - at[j - 1]) * out, left[j - 1] + (at[j] - at[i]) * out)
        row = j - i + 1  # viz: row
    return min(left[m - 1], right[m - 1])


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    r = [int(v) for v in data[2 + n:]]
    print(least_loss(s, x, r))


main()
