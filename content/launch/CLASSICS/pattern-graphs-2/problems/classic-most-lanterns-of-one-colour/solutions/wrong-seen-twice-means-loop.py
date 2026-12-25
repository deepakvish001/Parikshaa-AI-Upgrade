import sys


def most_same_colour(n, s, lanes):
    # s[i - 1] is the colour of stall i; lanes is a list of (u, v). Return the score, or -1.
    go = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in lanes:
        go[u].append(v)
        waiting[v] += 1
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
    met = [False] * (n + 1)
    for start in range(1, n + 1):
        if met[start]:
            continue
        stack = [start]
        met[start] = True
        while stack:
            x = stack.pop()
            for y in go[x]:
                if met[y]:
                    return -1
                met[y] = True
                stack.append(y)
    return best if len(order) == n else -1


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    lanes = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    print(most_same_colour(n, data[2], lanes))


main()
