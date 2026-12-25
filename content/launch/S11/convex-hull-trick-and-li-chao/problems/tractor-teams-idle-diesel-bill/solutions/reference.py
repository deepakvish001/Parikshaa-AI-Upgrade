import sys


def team_cost(n, k, fee, power):
    # Return the smallest total cost.
    a = sorted(power)
    dp = [0] * (n + 1)
    slope, base = [], []
    head = 0
    for i in range(k, n + 1):
        j = i - k
        if j == 0 or j >= k:
            m, c = -2 * a[j], dp[j] + a[j] * a[j]
            if len(slope) > head and slope[-1] == m:
                if base[-1] <= c:
                    m = None
                else:
                    slope.pop()
                    base.pop()
            if m is not None:
                while len(slope) - head >= 2 and (c - base[-2]) * (slope[-2] - slope[-1]) <= (base[-1] - base[-2]) * (slope[-2] - m):
                    slope.pop()
                    base.pop()
                slope.append(m)  # viz: add
                base.append(c)
        x = a[i - 1]
        while len(slope) - head >= 2 and slope[head + 1] * x + base[head + 1] <= slope[head] * x + base[head]:
            head += 1
        dp[i] = fee + x * x + slope[head] * x + base[head]  # viz: cut
    return dp[n]


def main():
    data = sys.stdin.read().split()
    n, k, fee = int(data[0]), int(data[1]), int(data[2])
    power = [int(x) for x in data[3:]]
    print(team_cost(n, k, fee, power))


main()
