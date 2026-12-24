import sys


def best_festival(n, walk, joy):
    # joy[i] holds the three show points of day i. Return the largest total.
    NONE = -10**18
    dp = [[NONE] * 3 for _ in range(8)]
    for h in range(3):
        dp[1 << h][h] = joy[0][h]
    for i in range(1, n):
        new = [[NONE] * 3 for _ in range(8)]
        for h in range(3):
            gain = joy[i][h]
            for mask in range(1, 8):
                a, b, c = dp[mask]
                value = max(a - (walk if h != 0 else 0), b - (walk if h != 1 else 0), c - (walk if h != 2 else 0)) + gain
                if value > new[mask | 1 << h][h]:
                    new[mask | 1 << h][h] = value
            best_here = max(new[m][h] for m in range(8))  # viz: hall
        dp = new
    return max(max(row) for row in dp)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rows = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    print(best_festival(n, data[1], rows))


main()
