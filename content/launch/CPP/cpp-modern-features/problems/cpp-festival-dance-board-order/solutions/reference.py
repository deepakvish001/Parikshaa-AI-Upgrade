import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    team = {}
    pos = 2
    for _ in range(n):
        team[data[pos]] = [int(data[pos + 1]), int(data[pos + 2])]
        pos += 3

    def key(name):
        return (-team[name][0], team[name][1], name)

    for _ in range(q):
        name = data[pos]
        team[name][0] += int(data[pos + 1])
        team[name][1] += int(data[pos + 2])
        pos += 3
        print(min(team, key=key), max(team, key=key))
    for name in sorted(team, key=key):
        print(name, team[name][0], team[name][1])


main()
