import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, limit = data[0], data[1]
    days = data[2:n + 2]
    coal = data[n + 2:2 * n + 2]
    front = [-1] + [p - 1 for p in data[2 * n + 2:]]
    yes, no = [-1] * n, [0] * n
    for plan in range(1 << n):
        cleared = [i for i in range(n) if plan >> i & 1]
        if sum(days[i] for i in cleared) > limit:
            continue
        if any(i > 0 and not plan >> front[i] & 1 for i in cleared):
            continue
        total = sum(coal[i] for i in cleared)
        for i in range(n):
            if plan >> i & 1:
                yes[i] = max(yes[i], total)
            else:
                no[i] = max(no[i], total)
    for i in range(n):
        print(yes[i], no[i])


main()
