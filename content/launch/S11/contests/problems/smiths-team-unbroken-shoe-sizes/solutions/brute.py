import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    boss = [0, 0] + data[1:n]
    size = [0] + data[n:]
    team = [[size[i]] if i else [] for i in range(n + 1)]
    for i in range(n, 1, -1):
        team[boss[i]] += team[i]
    out = []
    for i in range(1, n + 1):
        have = set(team[i])
        best = 0
        for x in have:
            length = 0
            while x + length in have:
                length += 1
            best = max(best, length)
        out.append(best)
    print(*out)


main()
