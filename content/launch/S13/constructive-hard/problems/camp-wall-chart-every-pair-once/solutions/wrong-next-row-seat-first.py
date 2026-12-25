import sys


def camp_sheets(m, lines):
    # lines is a list of (u, v). Return m lists: the players on seats 1..m+1.
    adj = [[] for _ in range(m + 2)]
    for u, v in lines:
        adj[u].append(v)
        adj[v].append(u)
    side = [-1] * (m + 2)
    side[1] = 0
    todo = [1]
    for v in todo:
        for u in adj[v]:
            if side[u] < 0:
                side[u] = 1 - side[v]
                todo.append(u)
    inner = [v for v in range(1, m + 2) if len(adj[v]) > 1]
    # an end of the row has at most one neighbour that is not a leaf
    ends = [v for v in inner if sum(len(adj[u]) > 1 for u in adj[v]) < 2]
    row = [ends[0] if ends else 1]
    while len(row) < len(inner):
        row.append(next(u for u in adj[row[-1]] if len(adj[u]) > 1 and u not in row[-2:]))
    order = [row[0]]
    for i, v in enumerate(row):
        outside = [u for u in adj[v] if len(adj[u]) == 1]
        if 0 < i < len(row) - 1:
            order += row[i + 1:i + 2] + outside
        else:
            order += outside + row[i + 1:i + 2]
    free = [0, 0]
    label = [0] * (m + 2)
    for v in order:
        label[v] = free[side[v]]  # viz: label
        free[side[v]] += 1
    sheets = []
    for day in range(m):
        sheets.append([(label[v] + (-day if side[v] else day)) % m + 1 for v in range(1, m + 2)])
    return sheets


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    lines = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(m)]
    for sheet in camp_sheets(m, lines):
        print(*sheet)


main()
