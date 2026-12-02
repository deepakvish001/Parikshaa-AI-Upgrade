import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = data[2]
    team_a = data[3:3 + n]
    team_b = data[3 + n:3 + n + m]
    ans = 0
    # TODO: count the pairs (a from team A, b from team B) whose tiles together are exactly the tiles of t
    print(ans)


main()
