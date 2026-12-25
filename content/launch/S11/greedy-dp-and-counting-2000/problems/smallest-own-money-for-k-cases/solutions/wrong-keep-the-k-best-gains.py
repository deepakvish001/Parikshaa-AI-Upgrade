import sys


def smallest_start(k, f, g):
    # Return the smallest starting money that lets exactly k cases be run.
    cases = sorted(zip(f, g), key=lambda c: c[0] - c[1])[:k]
    cases.sort(key=lambda c: (0, c[0]) if c[1] >= c[0] else (1, -c[1]))
    dp = [0]
    for fee, back in reversed(cases):
        change = fee - back
        longer = [fee if x + change < fee else x + change for x in dp]  # viz: front
        dp = [0] + list(map(min, dp[1:], longer)) + longer[len(dp) - 1:]
        del dp[k + 1:]
    return dp[k]


def main():
    data = sys.stdin.buffer.read().split()
    k = int(data[1])
    f = [int(x) for x in data[2::2]]
    g = [int(x) for x in data[3::2]]
    print(smallest_start(k, f, g))


main()
