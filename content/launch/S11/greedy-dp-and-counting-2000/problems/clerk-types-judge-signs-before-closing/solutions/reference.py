import sys


def best_value(T, a, b, v):
    # Return the largest total points of orders that can all be signed by minute T.
    n = len(a)
    order = sorted(range(n), key=lambda i: (0, a[i]) if a[i] < b[i] else (1, -b[i]))
    low = -10**12
    dp = [[low] * (T + 1) for _ in range(T + 1)]
    dp[0][0] = 0
    for turn, i in enumerate(order):
        x, y, w = a[i], b[i], v[i]  # viz: take
        for clerk in range(T - x - y, -1, -1):
            typed = clerk + x
            old, new = dp[clerk], dp[typed]
            first = typed + y
            value = max(old[:typed + 1]) + w
            if value > new[first]:
                new[first] = value
            if typed + 1 <= T - y:
                new[first + 1:] = map(max, new[first + 1:], [p + w for p in old[typed + 1:T - y + 1]])
    return max(0, max(max(row) for row in dp))


def main():
    data = sys.stdin.buffer.read().split()
    T = int(data[1])
    a = [int(x) for x in data[2::3]]
    b = [int(x) for x in data[3::3]]
    v = [int(x) for x in data[4::3]]
    print(best_value(T, a, b, v))


main()
