import sys


IMPOSSIBLE = -10**18


def rename(groups):
    name = {0: 0}
    return tuple(name.setdefault(g, len(name)) for g in groups)


def moves(groups, diagonal, j):
    # Return the state if the plot is not bought (None: a part of the estate is lost),
    # the state if it is bought, and whether buying it closes a pocket.
    up = groups[j]
    left = groups[j - 1] if j > 0 else 0
    before = up > 0 and j < len(groups) - 1  # the plot above is the next plot's diagonal
    skip = None
    if up == 0 or groups.count(up) > 1:
        skip = rename(groups[:j] + (0,) + groups[j + 1:]), before
    raw = [9 if g and g in (up, left) else g for g in groups]
    raw[j] = 9
    pocket = up > 0 and up == left and not diagonal
    return skip, (rename(raw), before), pocket


def best_purchase(r, c, k, profit):
    # Return the largest profit with exactly k pockets, or IMPOSSIBLE.
    # layer[state][p] = the best profit so far with p pockets
    layer = {((0,) * c, False): [0] + [IMPOSSIBLE] * k}
    known = {}
    best = IMPOSSIBLE
    for i in range(r):
        for j in range(c):
            gain = profit[i][j]
            following = {}
            for state, row in layer.items():
                if (state, j) not in known:
                    known[state, j] = moves(state[0], state[1], j)
                skip, buy, pocket = known[state, j]
                if skip:
                    old = following.get(skip)
                    following[skip] = list(map(max, old, row)) if old else row
                new = [x + gain if x > IMPOSSIBLE else x for x in row]
                if pocket:
                    new = [IMPOSSIBLE] + new[:-1]
                old = following.get(buy)
                following[buy] = list(map(max, old, new)) if old else new
                if new[k] > best and max(buy[0]) == 1:
                    best = new[k]
            layer = following  # viz: plot
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[:3]
    profit = [data[3 + i * c:3 + i * c + c] for i in range(r)]
    best = best_purchase(r, c, k, profit)
    print("IMPOSSIBLE" if best == IMPOSSIBLE else best)


main()
