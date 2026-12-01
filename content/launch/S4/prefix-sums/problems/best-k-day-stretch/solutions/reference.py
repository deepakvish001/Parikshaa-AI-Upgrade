import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]
    # Days are 1-based: pre[i] = p[1] + ... + p[i], pre[0] = 0. In the list, day i is p[i - 1].
    pre = [0] * (n + 1)
    for i in range(1, n + 1):
        pre[i] = pre[i - 1] + p[i - 1]
    # Days s .. s + k - 1 add up to pre[s + k - 1] - pre[s - 1]. The first start is day 1.
    best = pre[k] - pre[0]
    start = 1  # viz: first
    # The last start is n - k + 1 (that window ends on day n), so the range stops at n - k + 2.
    for s in range(2, n - k + 2):
        total = pre[s + k - 1] - pre[s - 1]  # viz: window
        if total > best:  # strictly larger: on a tie the earlier start stays
            best = total
            start = s  # viz: better
    sys.stdout.write(f"{best} {start}\n")


main()
