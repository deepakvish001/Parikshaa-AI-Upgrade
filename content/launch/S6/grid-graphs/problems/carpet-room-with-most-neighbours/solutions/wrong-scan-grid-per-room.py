import sys


def busiest_room(rows):
    # rows is a list of n strings. Return (row, column, neighbours).
    n, m = len(rows), len(rows[0])
    cells = "".join(rows)
    lab = [-1] * (n * m)
    first = []
    for start in range(n * m):
        if lab[start] >= 0:
            continue
        room = len(first)
        first.append(start)
        lab[start] = room
        todo = [start]
        while todo:
            v = todo.pop()
            r, c = divmod(v, m)
            for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= a < n and 0 <= b < m:
                    u = a * m + b
                    if lab[u] < 0 and cells[u] == cells[v]:
                        lab[u] = room
                        todo.append(u)
    near = [set() for _ in first]
    for v in range(n * m):
        for u in ([v + 1] if v % m + 1 < m else []) + ([v + m] if v + m < n * m else []):
            if lab[u] != lab[v]:
                near[lab[v]].add(lab[u])
                near[lab[u]].add(lab[v])  # viz: link
    for room in range(len(first)):
        for v in range(n * m):
            if lab[v] == room:
                pass
    best = 0
    for room in range(1, len(first)):
        if len(near[room]) > len(near[best]):
            best = room
    return first[best] // m + 1, first[best] % m + 1, len(near[best])


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*busiest_room(data[2:2 + n]))


main()
