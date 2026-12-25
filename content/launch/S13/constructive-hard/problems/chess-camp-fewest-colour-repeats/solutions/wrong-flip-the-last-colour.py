import sys


def game_at(n, r, t):
    # places (white, black) of game t in round r; place n - 1 is the middle
    if t == 0:
        return (n - 1, r) if r % 2 == 0 else (r, n - 1)
    x, y = (r + t) % (n - 1), (r - t) % (n - 1)
    return (x, y) if t % 2 == 1 else (y, x)


def plan_camp(n, first):
    # first is a list of (white, black). Return a list of n - 1 rounds, each a list of (white, black).
    child = [0] * n
    for t in range(n // 2):
        w, b = game_at(n, 0, t)
        child[w], child[b] = first[t]
    last = {}
    rounds = []
    for r in range(n - 1):
        games = []
        for t in range(n // 2):
            w, b = game_at(n, r, t)
            x, y = max(w, b), min(w, b)
            if last.get(x) == 1 and last.get(y) != 1 or r == 0 and x == b:
                x, y = y, x
            last[x], last[y] = 1, 0
            games.append((child[x], child[y]))
        rounds.append(games)
    return rounds


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    first = [(data[i], data[i + 1]) for i in range(1, n + 1, 2)]
    out = [str(n - 2)]
    for games in plan_camp(n, first):
        out.append(" ".join(f"{w} {b}" for w, b in games))
    print("\n".join(out))


main()
