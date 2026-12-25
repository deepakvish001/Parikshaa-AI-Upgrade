import sys


def claimed_squares(rows, camps):
    # rows: n strings of . and #. camps: list of (row, column, start), rows and columns from 1.
    n, m = len(rows), len(rows[0])
    cells = "".join(rows)
    order = sorted(range(len(camps)), key=lambda i: camps[i][2])
    owner = [0] * (n * m)
    when = [-1] * (n * m)
    frontier = []
    clock = 0
    nxt = 0
    while frontier or nxt < len(order):
        if not frontier:
            clock = max(clock, camps[order[nxt]][2])
        else:
            clock += 1
        fresh = []
        for v in frontier:
            r, c = divmod(v, m)
            for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                u = a * m + b
                if not (0 <= a < n and 0 <= b < m) or cells[u] != ".":
                    continue
                if when[u] < 0:
                    when[u] = clock
                    owner[u] = owner[v]  # viz: claim
                    fresh.append(u)
                elif when[u] == clock and owner[v] < owner[u]:
                    owner[u] = owner[v]
        while nxt < len(order) and camps[order[nxt]][2] == clock:
            i = order[nxt]
            nxt += 1
            u = (camps[i][0] - 1) * m + camps[i][1] - 1
            if when[u] < 0:
                when[u] = clock
                owner[u] = i + 1  # viz: camp
                fresh.append(u)
            elif when[u] == clock and i + 1 < owner[u]:
                owner[u] = i + 1
        frontier = fresh
    count = [0] * (len(camps) + 1)
    for who in owner:
        count[who] += 1
    return count[1:]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[2])
    rows = data[3:3 + n]
    rest = [int(x) for x in data[3 + n:]]
    camps = [tuple(rest[3 * i:3 * i + 3]) for i in range(k)]
    print(*claimed_squares(rows, camps))


main()
