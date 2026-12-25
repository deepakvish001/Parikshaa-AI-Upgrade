import sys


def hall_outline(s):
    # Return the corners as a list of (x, y), or None if no hall has these turns.
    n = len(s)
    difference = s.count("L") - s.count("R")
    if abs(difference) != 4:
        return None
    mirrored = difference < 0
    left = [(c == "L") != mirrored for c in s]
    head = []
    d = 0
    for turn in left:
        d = (d + (1 if turn else 3)) % 4
        head.append(d)
    before = [(i - 1) % n for i in range(n)]
    after = [(i + 1) % n for i in range(n)]
    gone = [False] * n
    undo = []
    alive = n
    todo = list(range(n))
    while alive > 4:
        c = todo.pop()
        b = before[c]
        a = before[b]
        if gone[c] or left[c] or not left[a] or not left[b]:
            continue
        p = before[a]
        after[p] = c
        before[c] = p
        gone[a] = gone[b] = True
        left[c] = True
        alive -= 2
        undo.append((a, b, c, p))
        todo.append(after[after[c]])
        todo.append(after[c])

    # wall i starts at corner i and lies on its own line; n and n + 1 are the two list heads
    up = [0] * (n + 2)
    down = [0] * (n + 2)

    def link(*chain):
        for u, v in zip(chain, chain[1:]):
            up[u] = v
            down[v] = u

    start = next(i for i in range(n) if not gone[i])
    square = [start]
    for _ in range(3):
        square.append(after[square[-1]])
    wall = {head[i]: i for i in square}
    link(n, wall[3], wall[1], n)
    link(n + 1, wall[0], wall[2], n + 1)

    value = [0] * n
    value[wall[3]] = value[wall[0]] = 1
    value[wall[1]] = value[wall[2]] = 2
    placed = square[:]

    def insert(line, near, forward):
        u = near if forward else down[near]
        link(u, line, up[u])
        new = value[near] + (1 if forward else 0)
        for j in range(n):
            if value[j] >= new and head[j] % 2 == head[near] % 2:
                value[j] += 1
        value[line] = new

    for a, b, c, p in reversed(undo):
        insert(a, c, head[p] < 2)  # viz: bump
        insert(b, p, head[c] < 2)

    rank = [0] * n
    for list_head in (n, n + 1):
        at = up[list_head]
        number = 0
        while at != list_head:
            number += 1
            rank[at] = number
            at = up[at]
    corners = []
    for i in range(n):
        u, v = (i - 1) % n, i
        if head[u] % 2 == 0:
            u, v = v, u
        x = rank[u]
        if mirrored:
            x = n // 2 + 1 - x
        corners.append((x, rank[v]))  # viz: corner
    return corners


def main():
    data = sys.stdin.read().split()
    out = []
    for s in data[1:]:
        corners = hall_outline(s)
        if corners is None:
            out.append("-1")
        else:
            out += ["%d %d" % c for c in corners]
    print("\n".join(out))


main()
