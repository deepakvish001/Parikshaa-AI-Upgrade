import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = [0, 0] + data[1:]
    for k in range(1, n + 1):
        have = [1] * (n + 1)
        teams = 0
        for v in range(n, 1, -1):
            if have[v] >= k:
                teams += 1
            else:
                have[up[v]] += have[v]
        print(teams, have[1])


main()
