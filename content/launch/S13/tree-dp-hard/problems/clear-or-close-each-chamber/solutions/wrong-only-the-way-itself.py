import sys
from array import array


def with_and_without(n, limit, up, days, coal):
    # up[i] for i = 2..n, days[i] and coal[i] for i = 1..n. Return a list of n pairs (with, without).
    size = [0] + [1] * n
    for v in range(n, 1, -1):
        size[up[v]] += size[v]
    place = [0] * (n + 1)
    room = [0] * (n + 1)
    at = [0] * n
    for v in range(1, n + 1):
        if v > 1:
            place[v] = room[up[v]]
            room[up[v]] += size[v]
        room[v] = place[v] + 1
        at[place[v]] = v
    never = -10 ** 9
    # head[x][d]: the most coal on ways from place 0 to place x in at most d days
    head = [None] * (n + 1)
    head[0] = array("i", [0]) * (limit + 1)
    for x in range(n):
        v = at[x]
        row = head[x]
        c, a = min(days[v], limit + 1), coal[v]
        took = [never] * c + [y + a for y in row[:limit + 1 - c]]
        if head[x + 1] is not None:
            took = [y if y > z else z for y, z in zip(took, head[x + 1])]
        head[x + 1] = array("i", took)
        z = x + size[v]
        if head[z] is None:
            head[z] = row
        else:
            head[z] = array("i", [p if p > q else q for p, q in zip(row, head[z])])  # viz: jump
    # tail[x][d]: the same from place x to the end
    tail = [None] * (n + 1)
    tail[n] = array("i", [0]) * (limit + 1)
    yes = [-1] * (n + 1)
    skip = [0] * (n + 1)
    for x in range(n - 1, -1, -1):
        v = at[x]
        row, near, far = head[x], tail[x + 1], tail[x + size[v]]
        c, a = days[v], coal[v]
        skip[v] = max(p + q for p, q in zip(row, reversed(far)))
        if c > limit:
            tail[x] = far
            continue
        best = a + max(p + q for p, q in zip(row, reversed(near[:limit + 1 - c])))
        if up[v] > 1 and size[v] == 1:
            at_all, w, spent = 0, v, 0
            while w:
                at_all += coal[w]
                spent += days[w]
                w = up[w]
            best = at_all if spent <= limit else -1
        if best > 0:
            yes[v] = best
        back = far[:c]
        back.extend([p + a if p + a > q else q for p, q in zip(near, far[c:])])
        tail[x] = back
    for v in range(2, n + 1):
        if skip[up[v]] > skip[v]:
            skip[v] = skip[up[v]]
    return [(yes[v], skip[v]) for v in range(1, n + 1)]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, limit = data[0], data[1]
    days = [0] + data[2:n + 2]
    coal = [0] + data[n + 2:2 * n + 2]
    up = [0, 0] + data[2 * n + 2:]
    print("\n".join(f"{x} {y}" for x, y in with_and_without(n, limit, up, days, coal)))


main()
