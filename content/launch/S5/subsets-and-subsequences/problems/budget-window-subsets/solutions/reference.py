import sys

sys.setrecursionlimit(10000)


def count_window(prices, i, total, low, high):
    # Base case: every lot is decided; total is the cost of this one pick.
    if i == len(prices):
        hit = 1 if low <= total <= high else 0  # viz: leaf
        return hit
    # Leap of faith: each call counts the picks of lots i + 1 .. n - 1 that land in the window.
    skip = count_window(prices, i + 1, total, low, high)
    take = count_window(prices, i + 1, total + prices[i], low, high)
    both = skip + take  # viz: back
    return both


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
        ways = count_window(prices, 0, 0, low, high)
        # The empty pick has total 0 and was counted when low == 0; it is not allowed.
        if low == 0:
            ways -= 1
        out.append(str(ways))
    sys.stdout.write("\n".join(out) + "\n")


main()
