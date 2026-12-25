import sys


def count_timetables(h, g, lo, hi):
    # paper i may start from lo[i] to hi[i]; neighbours differ by at least g. Return the count mod 1000000007.
    mod = 1000000007
    prev = [0] * (h + 1)
    for x in range(lo[0], hi[0] + 1):
        prev[x] = 1
    for i in range(1, len(lo)):
        pre = [0] * (h + 1)
        for x in range(1, h + 1):
            pre[x] = (pre[x - 1] + prev[x]) % mod
        cur = [0] * (h + 1)
        for x in range(lo[i], hi[i] + 1):
            near = 0
            if g > 0:
                near = pre[min(h, x + g - 1)] - pre[max(0, x - g)]
            cur[x] = (pre[h] - near) % mod  # viz: cell
        prev = cur
    return sum(prev) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h, g = data[:3]
    print(count_timetables(h, g, data[3:3 + 2 * n:2], data[4:4 + 2 * n:2]))


main()
