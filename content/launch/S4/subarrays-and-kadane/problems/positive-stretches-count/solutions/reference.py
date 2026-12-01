import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    r = [int(x) for x in data[1:1 + n]]
    # Days are 1-based: pre[i] = r[1] + ... + r[i], pre[0] = 0. In the list, day i is r[i - 1].
    pre = [0] * (n + 1)
    for i in range(1, n + 1):
        pre[i] = pre[i - 1] + r[i - 1]
    # The stretch of days lo..hi totals pre[hi] - pre[lo - 1]. Try every pair lo <= hi once.
    count = 0
    for lo in range(1, n + 1):
        base = pre[lo - 1]  # viz: start
        for hi in range(lo, n + 1):
            if pre[hi] - base > 0:  # strictly positive: a total of 0 is not good
                count += 1  # viz: good
    sys.stdout.write(f"{count}\n")


main()
