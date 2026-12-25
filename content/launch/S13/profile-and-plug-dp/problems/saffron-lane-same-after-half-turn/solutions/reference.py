import sys


MOD = 1000000007


def partner(state, p):
    # The place of the other end of the piece whose end is at place p.
    step = 1 if state >> 2 * p & 3 == 1 else -1
    depth = 0
    while True:
        d = state >> 2 * p & 3
        if d:
            depth += 1 if d == 1 else -1
        if depth == 0:
            return p
        p += step


def count_lanes(r, c, grid):
    # Return the number of lanes modulo 1000000007.
    def sign(i, j):
        both = grid[i][j] + grid[r - 1 - i][c - 1 - j]
        return "#" if "#" in both else "*" if "*" in both else "."

    if any({grid[i][j], grid[r - 1 - i][c - 1 - j]} == {"*", "#"} for i in range(r) for j in range(c)):
        return 0
    layer = {0: 1}
    for i in range(r // 2):
        layer = {state << 2: ways for state, ways in layer.items()}
        for j in range(c):
            here = sign(i, j)
            following = {}
            a, b = 2 * j, 2 * j + 2
            for state, ways in layer.items():
                left, up = state >> a & 3, state >> b & 3
                rest = state & ~(15 << a)
                out = []
                if here == "#":
                    if left == 0 and up == 0:
                        out.append(state)
                elif left == 0 and up == 0:
                    if here == ".":
                        out.append(state)
                    if j < c - 1:
                        out.append(state | 1 << a | 2 << b)
                elif left == 0 or up == 0:
                    end = left + up
                    out.append(rest | end << a)
                    if j < c - 1:
                        out.append(rest | end << b)
                elif left == 1 and up == 1:
                    out.append(rest ^ 3 << 2 * partner(state, j + 1))
                elif left == 2 and up == 2:
                    out.append(rest ^ 3 << 2 * partner(state, j))
                elif left == 2 and up == 1:
                    out.append(rest)
                for s in out:
                    following[s] = (following.get(s, 0) + ways) % MOD
            layer = following  # viz: plot

    middle = [sign(r // 2, j) for j in range(c)] if r % 2 == 1 else []

    def one_loop(state):
        # nodes 0..c-1: open ends above the middle; nodes c..2c-1: open ends below it
        arc, link = {}, {}
        for j in range(c):
            if state >> 2 * j & 3:
                other = partner(state, j)
                arc[j] = other
                arc[2 * c - 1 - j] = 2 * c - 1 - other
        if r % 2 == 0:
            for j in range(c):
                if (j in arc) != (c + j in arc):
                    return False
                link[j], link[c + j] = c + j, j
        else:
            carried = None  # the open end that walks to the right inside the middle row
            for j in range(c):
                ends = [x for x in (j, c + j) if x in arc]
                if len(ends) == 2 and carried is not None:
                    return False
                used = len(ends) > 0 or carried is not None
                if used and middle[j] == "#" or not used and middle[j] == "*":
                    return False
                if len(ends) == 2:
                    link[ends[0]], link[ends[1]] = ends[1], ends[0]
                elif len(ends) == 1 and carried is None:
                    carried = ends[0]
                elif len(ends) == 1:
                    link[carried], link[ends[0]] = ends[0], carried
                    carried = None
        first = min(arc)
        node, seen = first, 0
        while True:
            node = link[arc[node]]
            seen += 2
            if node == first:
                return seen == len(arc)

    total = 0
    for state, ways in layer.items():
        if state and one_loop(state):
            total += ways
    return total % MOD


def main():
    data = sys.stdin.read().split()
    print(count_lanes(int(data[0]), int(data[1]), data[2:]))


main()
