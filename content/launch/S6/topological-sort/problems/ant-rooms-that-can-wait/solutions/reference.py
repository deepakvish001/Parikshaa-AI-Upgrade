import sys


def spare_hours(t, rules):
    # t[i] is the time of room i + 1; rules is a list of (u, v). Return a list of n numbers.
    n = len(t)
    after = [[] for _ in range(n)]
    waiting = [0] * n
    for u, v in rules:
        after[u - 1].append(v - 1)
        waiting[v - 1] += 1
    order = [i for i in range(n) if waiting[i] == 0]
    start = [0] * n
    total = 0
    for room in order:
        total = max(total, start[room] + t[room])
        for v in after[room]:
            start[v] = max(start[v], start[room] + t[room])
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    end = [total] * n
    spare = [0] * n
    for room in reversed(order):
        for v in after[room]:
            end[room] = min(end[room], end[v] - t[v])
        spare[room] = end[room] - t[room] - start[room]  # viz: back
    return spare


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    rest = data[2 + n:]
    rules = [(int(rest[2 * i]), int(rest[2 * i + 1])) for i in range(m)]
    print(*spare_hours(t, rules))


main()
