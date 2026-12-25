import sys


def paint_backdrops(h, w, k):
    # h rows, w columns, k dyes. Return the number of valid backdrops, mod 1000000007.
    mod = 1000000007
    memo = [{} for _ in range(h)]

    def moves(state, i):
        diag, col = state[0], state[1:]
        used = max(state)
        out = []
        for d in range(1, used + 2):
            weight = 1 if d <= used else (k - used) % mod
            if d <= used:
                if d == col[i] or (i and d == col[i - 1]):
                    continue
                if i == 1 and col[i] and len({d, diag, col[i - 1], col[i]}) > 3:
                    continue
            elif i == 1 and col[i] and len({d, diag, col[i - 1], col[i]}) > 3:
                continue
            if not weight:
                continue
            after = [col[i] if i < h - 1 else 0, *col]
            after[i + 1] = d
            names = {0: 0}
            for x in after:
                if x not in names:
                    names[x] = len(names)
            out.append((tuple(names[x] for x in after), weight))
        return out

    ways = {(0,) * (h + 1): 1}
    for j in range(w):
        for i in range(h):
            nxt = {}
            known = memo[i]
            for state, v in ways.items():
                step = known.get(state)
                if step is None:
                    step = known[state] = moves(state, i)
                for after, weight in step:
                    nxt[after] = (nxt.get(after, 0) + v * weight) % mod
            ways = nxt  # viz: cell
    return sum(ways.values()) % mod


def main():
    h, w, k = map(int, sys.stdin.read().split())
    print(paint_backdrops(h, w, k))


main()
