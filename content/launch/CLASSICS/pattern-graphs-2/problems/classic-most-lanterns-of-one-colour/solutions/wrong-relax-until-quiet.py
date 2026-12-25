import sys


def most_same_colour(n, s, lanes):
    # s[i - 1] is the colour of stall i; lanes is a list of (u, v). Return the score, or -1.
    go = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in lanes:
        go[u].append(v)
        waiting[v] += 1
    mine = [None] + [[int(ord(s[i]) - 97 == c) for c in range(26)] for i in range(n)]
    table = [row[:] if row else None for row in mine]
    for _ in range(n + 1):
        changed = False
        for u, v in lanes:
            better = list(map(max, table[v], (a + b for a, b in zip(table[u], mine[v]))))
            if better != table[v]:
                table[v] = better
                changed = True
        if not changed:
            return max(max(row) for row in table[1:])
    return -1
    seen = [[0] * 26 for _ in range(n + 1)]
    order = [u for u in range(1, n + 1) if waiting[u] == 0]
    head, best = 0, 0
    while head < len(order):
        u = order[head]
        head += 1
        colour = ord(s[u - 1]) - ord("a")
        seen[u][colour] += 1
        best = max(best, seen[u][colour])  # viz: take
        for v in go[u]:
            seen[v] = list(map(max, seen[v], seen[u]))
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    return best if len(order) == n else -1


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    lanes = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    print(most_same_colour(n, data[2], lanes))


main()
