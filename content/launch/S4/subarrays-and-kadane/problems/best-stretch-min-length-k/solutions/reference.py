import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]   # p[0..n-1]: day d is p[d - 1]
    pre = [0] * (n + 1)   # pre[i] = p[0] + ... + p[i - 1], the total of days 1..i
    for i in range(n):
        pre[i + 1] = pre[i] + p[i]
    # A stretch of days j + 1 .. i has total pre[i] - pre[j], and it has at least k days when j <= i - k.
    low = pre[0]   # the smallest pre[j] over j = 0 .. i - k
    best = float("-inf")
    for i in range(k, n + 1):
        low = min(low, pre[i - k])
        best = max(best, pre[i] - low)   # viz: day
    sys.stdout.write(str(best) + "\n")


main()
