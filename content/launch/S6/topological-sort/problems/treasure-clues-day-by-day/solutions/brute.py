import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    left = set(range(1, n + 1))
    days = []
    while left:
        blocked = {v for u, v in rules if u in left}
        today = [c for c in left if c not in blocked]
        days.append(len(today))
        left -= set(today)
    print(len(days))
    print(*days)


main()
