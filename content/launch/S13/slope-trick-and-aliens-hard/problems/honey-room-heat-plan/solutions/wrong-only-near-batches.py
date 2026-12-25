import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    best, weight, change = data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:]
    table = {x: (abs(x - best[0]) * weight[0], None) for x in best[:2]}
    rows = [table]
    for i in range(1, n):
        new = {}
        for x in best[i - 1:i + 2]:
            y = min(table, key=lambda y: table[y][0] + abs(x - y) * change[i - 1])
            new[x] = (table[y][0] + abs(x - y) * change[i - 1] + abs(x - best[i]) * weight[i], y)
        table = new
        rows.append(table)
    x = min(table, key=lambda x: table[x][0])
    print(table[x][0])
    plan = []
    for row in reversed(rows):
        plan.append(x)
        x = row[x][1]
    print(*reversed(plan))


main()
