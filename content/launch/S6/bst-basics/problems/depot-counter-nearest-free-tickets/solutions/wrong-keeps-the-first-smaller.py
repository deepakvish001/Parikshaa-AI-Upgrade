import sys


def near_tickets(n, val, left, right, x):
    # Return (low, high) for one passenger, -1 where there is none.
    node, low, high = 1, -1, -1
    while node:
        here = val[node]  # viz: look
        if here == x:
            return x, x
        if here < x:
            low, node = (here if low == -1 else low), right[node]
        else:
            high, node = here, left[node]
    return low, high


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    q = int(data[3 * n + 1])
    for x in data[3 * n + 2:3 * n + 2 + q]:
        print(*near_tickets(n, val, left, right, int(x)))


main()
