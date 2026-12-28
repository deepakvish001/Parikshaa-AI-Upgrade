import sys


def find_marks(n, moves, gamma):
    boss = list(range(n))
    for u, v, f in moves:
        if boss[u] != boss[v]:
            lo, hi = min(boss[u], boss[v]), max(boss[u], boss[v])
            boss = [lo if b == hi else b for b in boss]
    marks = [0.0] * n
    for g in range(n):
        rooms = [r for r in range(n - 1, -1, -1) if boss[r] == g]
        k = len(rooms)
        place = {r: i for i, r in enumerate(rooms)}
        rows = []
        for u, v, f in moves:
            if boss[u] == g:
                row = [0.0] * k + [f]
                row[place[v]] += gamma
                row[place[u]] -= 1.0
                rows.append(row)
        done, where = 0, {}
        for c in range(k):
            if done == len(rows):
                break
            p = max(range(done, len(rows)), key=lambda i: abs(rows[i][c]))
            if abs(rows[p][c]) < 1e-9:
                continue
            rows[done], rows[p] = rows[p], rows[done]
            top = rows[done]
            for i in range(len(rows)):
                if i != done and rows[i][c] != 0.0:
                    q = rows[i][c] / top[c]
                    rows[i] = [x - q * y for x, y in zip(rows[i], top)]
            where[c] = done
            done += 1
        if any(abs(row[k]) > 1e-6 for row in rows[done:]):
            return None
        for c, i in where.items():
            marks[rooms[c]] = rows[i][k] / rows[i][c]
    return marks


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        moves = []
        for _ in range(m):
            moves.append((int(data[at]), int(data[at + 1]), float(data[at + 2])))
            at += 3
        marks = find_marks(n, moves, gamma)
        if marks is None:
            print("NO")
        else:
            print("YES")
            print(" ".join("%.6f" % (round(x, 6) + 0.0) for x in marks))


main()
