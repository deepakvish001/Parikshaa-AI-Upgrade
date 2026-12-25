import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        slips = [(data[at + 3 * i], int(data[at + 3 * i + 1]), int(data[at + 3 * i + 2])) for i in range(n)]
        at += 3 * n
        names = sorted(set(s[0] for s in slips))
        print(len(names))
        for name in names:
            mine = [s for s in slips if s[0] == name]
            money = 0
            for s in mine:
                money += s[1] * s[2]
            print(name, len(mine), sum(s[1] for s in mine), money, max(s[1] for s in mine))


main()
