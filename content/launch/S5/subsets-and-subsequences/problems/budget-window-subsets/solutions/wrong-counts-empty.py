import sys

sys.setrecursionlimit(10000)


def count_window(prices, i, total, low, high):
    if i == len(prices):
        return 1 if low <= total <= high else 0
    skip = count_window(prices, i + 1, total, low, high)
    take = count_window(prices, i + 1, total + prices[i], low, high)
    return skip + take


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, low, high = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        prices = [int(x) for x in data[pos:pos + n]]
        pos += n
        # Wrong: prints the count of the tree as it is. The leaf where every lot is skipped
        # (total 0) is counted whenever low == 0, but the order must have at least one lot.
        out.append(str(count_window(prices, 0, 0, low, high)))
    sys.stdout.write("\n".join(out) + "\n")


main()
