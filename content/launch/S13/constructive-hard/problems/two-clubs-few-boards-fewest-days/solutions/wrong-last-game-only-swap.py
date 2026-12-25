import sys


def plan_days(a, b, k, games):
    # games[i] = (x, y), both from 1. Return (number of days, list with the day of each game).
    m = len(games)
    ends = [(x - 1, a + y - 1) for x, y in games]
    load = [0] * (a + b)
    for u, v in ends:
        load[u] += 1
        load[v] += 1
    days = max(max(load), (m + k - 1) // k)
    at = [[-1] * days for _ in range(a + b)]  # at[player][day] = game
    day = [-1] * m
    held = [0] * days

    def walk(x, p, q):
        # the games of days p and q that hang together, from player x who is free on day q
        path = []
        now = p
        while at[x][now] >= 0:
            game = at[x][now]
            path.append(game)
            x = ends[game][0] + ends[game][1] - x
            now = p + q - now
        return path

    def swap(path, p, q):
        for game in path:
            for x in ends[game]:
                at[x][day[game]] = -1
        for game in path:
            day[game] = p + q - day[game]
            for x in ends[game]:
                at[x][day[game]] = game

    for i in range(m):
        u, v = ends[i]
        p = at[u].index(-1) if -1 in at[u] else 0
        q = at[v].index(-1) if -1 in at[v] else 0
        if at[v][p] >= 0:
            swap(walk(v, p, q)[:1], p, q)
        day[i] = p  # viz: game
        at[u][p] = at[v][p] = i

    for d in day:
        held[d] += 1
    q = 0
    for p in range(days):
        while held[p] > k:
            while held[q] >= k:
                q += 1
            for x in range(a):
                if held[p] <= k or held[q] >= k:
                    break
                if at[x][p] >= 0 and at[x][q] < 0:
                    path = walk(x, p, q)
                    if len(path) % 2 == 1:
                        swap(path, p, q)
                        held[p] -= 1
                        held[q] += 1
    return days, [d + 1 for d in day]


def main():
    data = list(map(int, sys.stdin.read().split()))
    a, b, m, k = data[:4]
    games = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
    days, day = plan_days(a, b, k, games)
    print(days)
    print(*day)


main()
