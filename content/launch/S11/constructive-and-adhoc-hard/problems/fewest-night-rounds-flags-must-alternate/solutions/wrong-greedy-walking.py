import sys


def night_rounds(n, bridges):
    # bridges is a list of (u, v, colour). Return one list per round: [start, bridge numbers from 1].
    m = len(bridges)
    end = []
    red = [[] for _ in range(n + 1)]
    white = [[] for _ in range(n + 1)]
    for e, (u, v, c) in enumerate(bridges):
        side = red if c == "R" else white
        side[u].append(2 * e)
        side[v].append(2 * e + 1)
        end += [u, v]
    up = list(range(m))
    walk = [False] * m

    def find(x):
        while up[x] != x:
            up[x] = up[up[x]]
            x = up[x]
        return x

    def join(a, b):
        up[a] = b
        walk[b] = walk[a] or walk[b]

    spots = []
    for v in range(1, n + 1):
        r, w = red[v], white[v]
        rows = [[r[i] if i < len(r) else -1, w[i] if i < len(w) else -1] for i in range(max(len(r), len(w)))]
        for x, y in rows:
            if x >= 0 and y >= 0 and find(x >> 1) != find(y >> 1):
                join(find(x >> 1), find(y >> 1))
        spots.append(rows)
    for rows in spots:
        for x, y in rows:
            if x < 0 or y < 0:
                walk[find(max(x, y) >> 1)] = True
    used = [False] * m
    spot = [{"R": list(red[v]), "W": list(white[v])} for v in range(n + 1)]

    def go(v, colour):
        row = spot[v][colour]
        while row and used[row[-1] >> 1]:
            row.pop()
        return row[-1] if row else -1

    greedy = []
    starts = [v for v in range(1, n + 1) for _ in range(abs(len(red[v]) - len(white[v])))]
    for v in starts + list(range(1, n + 1)):
        while True:
            h = go(v, "R" if len(red[v]) >= len(white[v]) else "W")
            if h < 0:
                h = max(go(v, "R"), go(v, "W"))
            if h < 0:
                break
            path = [v]
            while h >= 0:
                used[h >> 1] = True
                path.append((h >> 1) + 1)
                h = go(end[h ^ 1], "W" if bridges[h >> 1][2] == "R" else "R")
            greedy.append(path)
            if v in starts:
                break
    return greedy
    mate = [-1] * (2 * m)
    for rows in spots:
        for row in rows[1:]:
            a = find(max(rows[0]) >> 1)
            b = find(max(row) >> 1)
            if a != b and not (walk[a] and walk[b]):
                rows[0][1], row[1] = row[1], rows[0][1]
                join(a, b)
        for x, y in rows:
            if x >= 0 and y >= 0:
                mate[x], mate[y] = y, x
    done = [False] * m
    rounds = []
    ends = [h for h in range(2 * m) if mate[h] < 0]
    for h in ends + list(range(0, 2 * m, 2)):
        if done[h >> 1]:
            continue
        path = [end[h]]
        while h >= 0 and not done[h >> 1]:
            done[h >> 1] = True
            path.append((h >> 1) + 1)  # viz: walk
            h = mate[h ^ 1]
        rounds.append(path)
    return rounds


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    bridges = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), data[4 + 3 * i]) for i in range(m)]
    rounds = night_rounds(n, bridges)
    print(len(rounds))
    for r in rounds:
        print(r[0], len(r) - 1, *r[1:])


main()
