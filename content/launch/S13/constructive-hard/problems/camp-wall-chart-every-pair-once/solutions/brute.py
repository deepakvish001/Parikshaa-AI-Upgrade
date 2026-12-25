import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    adj = [[] for _ in range(m + 2)]
    for i in range(m):
        u, v = data[1 + 2 * i], data[2 + 2 * i]
        adj[u].append(v)
        adj[v].append(u)
    side, up, seats = {1: 0}, {1: 0}, [1]
    for v in seats:
        for u in adj[v]:
            if u not in side:
                side[u], up[u] = 1 - side[v], v
                seats.append(u)
    met = set()
    sheet = [[0] * (m + 2) for _ in range(m)]

    def fill(day, i):
        if i == m + 1:
            day, i = day + 1, 0
        if day == m:
            return True
        v = seats[i]
        taken = {sheet[day][u] for u in seats[:i] if side[u] == side[v]}
        for who in range(1, m + 1):
            if who in taken:
                continue
            other = sheet[day][up[v]]
            pair = (who, other) if side[v] == 0 else (other, who)
            if i and pair in met:
                continue
            sheet[day][v] = who
            if i:
                met.add(pair)
            if fill(day, i + 1):
                return True
            met.discard(pair)
        return False

    fill(0, 0)
    for day in sheet:
        print(*day[1:m + 2])


main()
