import sys


P = 10**9 + 7


def watchman_round(r, c, field, across, down):
    # Return (cost, plans), or None when no round exists.
    huts = [i * c + j for i in range(r) for j in range(c) if field[i][j] == "*"]
    if len(huts) == 1:
        return 0, 1
    # A border has c + 1 cut lanes: below each column, and to the right of the last crossing.
    # Code of a cut lane: 0 = not used, else 2 * group + (walks - 1), groups are 1, 2, ...
    memo = {}

    def moves(border, j, hut, can_down, can_right):
        up, left = border[j], border[c]
        out = []
        came = (up & 1) + (up > 0) + (left & 1) + (left > 0)
        rest = list(border)
        rest[j] = rest[c] = 0
        group = (up or left) >> 1 or 9
        if up and left:
            rest = [group * 2 + (x & 1) if x and x >> 1 == left >> 1 else x for x in rest]
        for below in range(3 if can_down else 1):
            for right in range(3 if can_right else 1):
                if (came + below + right) % 2 or (hut and came + below + right == 0):
                    continue
                if came and not below and not right and all(x >> 1 != group for x in rest):
                    if not any(rest):
                        out.append((None, 0, 0))  # the group is closed and nothing else is open
                    continue
                b = rest[:]
                if below:
                    b[j] = group * 2 + below - 1
                if right:
                    b[c] = group * 2 + right - 1
                name = {}
                for t, x in enumerate(b):
                    if x:
                        b[t] = name.setdefault(x >> 1, len(name) + 1) * 2 + (x & 1)
                out.append((tuple(b), below, right))
        return out

    best, plans = None, 0
    cur = {(0,) * (c + 1): (0, 1)}
    for i in range(r):
        for j in range(c):
            nxt = {}
            water = field[i][j] == "#"
            hut = field[i][j] == "*"
            can_down = not water and i + 1 < r and field[i + 1][j] != "#"
            can_right = not water and j + 1 < c and field[i][j + 1] != "#"
            pay_down = down[i][j] if can_down else 0
            pay_right = across[i][j] if can_right else 0
            for border, (cost, ways) in cur.items():
                key = (border, j, hut, can_down, can_right)
                if key not in memo:
                    memo[key] = moves(*key)
                for to, below, right in memo[key]:
                    total = cost + below * pay_down + right * pay_right
                    if to is None:
                        if i * c + j >= huts[-1]:
                            if best is None or total < best:
                                best, plans = total, ways
                            elif total == best:
                                plans += ways
                        continue
                    old = nxt.get(to)
                    if old is None or total < old[0]:
                        nxt[to] = (total, ways)
                    elif total == old[0]:
                        nxt[to] = (total, (old[1] + ways) % P)
            cur = nxt  # viz: cross
    return None if best is None else (best, plans % P)


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    field = [list(row) for row in data[2:2 + r]]
    costs = [int(x) for x in data[2 + r:]]
    across = [costs[i * (c - 1):(i + 1) * (c - 1)] for i in range(r)]
    costs = costs[r * (c - 1):]
    down = [costs[i * c:(i + 1) * c] for i in range(r - 1)]
    answer = watchman_round(r, c, field, across, down)
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
