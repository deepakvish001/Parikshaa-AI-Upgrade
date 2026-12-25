import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    best, weight, change = data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:]
    top = max(best)
    loss = [abs(x - best[0]) * weight[0] for x in range(1, top + 1)]
    came = []
    for i in range(1, n):
        row, new = [], []
        for x in range(top):
            y = min(range(top), key=lambda y: loss[y] + abs(x - y) * change[i - 1])
            row.append(y)
            new.append(loss[y] + abs(x - y) * change[i - 1] + abs(x + 1 - best[i]) * weight[i])
        came.append(row)
        loss = new
    x = loss.index(min(loss))
    plan = [x + 1]
    for row in reversed(came):
        x = row[x]
        plan.append(x + 1)
    print(min(loss))
    print(*reversed(plan))


main()
