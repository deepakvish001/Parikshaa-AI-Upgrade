import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    crop = data[2:]
    big = 10**18
    dp = [0] + [big] * n
    for _ in range(k):
        new = [big] * (n + 1)
        for end in range(1, n + 1):
            inside = set()
            cost = 0
            for start in range(end - 1, -1, -1):
                if crop[start] in inside:
                    cost += 1
                inside.add(crop[start])
                if dp[start] + cost < new[end]:
                    new[end] = dp[start] + cost
        dp = new
    print(dp[n])


main()
