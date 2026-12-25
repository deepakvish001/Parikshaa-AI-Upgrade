import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:]]
    mod = 1000000007
    row = [[1]]
    for i in range(1, n + 1):
        row.append([1] + [(row[-1][k - 1] + row[-1][k]) % mod for k in range(1, i)] + [1])
    ways = [1] + [0] * n
    previous = 0
    for i, mark in enumerate(p, 1):
        gap, previous = mark - previous, mark
        powers = [1]
        for _ in range(n):
            powers.append(powers[-1] * gap % mod)
        new = [0] * (n + 1)
        for have in range(i - 1, n + 1):
            if ways[have]:
                for take in range(max(0, i - have), n - have + 1):
                    new[have + take] = (new[have + take] + ways[have] * row[n - have][take] * powers[take]) % mod
        ways = new
    print(ways[n])


main()
