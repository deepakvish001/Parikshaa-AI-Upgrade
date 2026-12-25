import sys


NONE = -10**18


def partner(state, p):
    # The place of the other end of the piece; ends are 1 (opens), 2 (closes), 3 (the other end is final).
    step = 1 if state >> 2 * p & 3 == 1 else -1
    depth = 0
    while True:
        d = state >> 2 * p & 3
        if d == 1:
            depth += 1
        elif d == 2:
            depth -= 1
        if depth == 0:
            return p
        p += step


def moves(state, j, c):
    # Return the state after skipping the box (or None) and the list of states after using it.
    done = 4 ** (c + 1)
    if state == done:
        return done, []
    left, up = state >> 2 * j & 3, state >> 2 * j + 2 & 3
    rest = state & ~(15 << 2 * j)
    finals = sum(state >> 2 * p & 3 == 3 for p in range(c + 1))
    down, right = 2 * j, 2 * j + 2
    use = []
    if left == 0 and up == 0:
        if j < c - 1:
            use.append(state | 1 << down | 2 << right)
        if finals < 2:
            use.append(state | 3 << down)
            if j < c - 1:
                use.append(state | 3 << right)
        if state == 0:
            use.append(done)
        return state, use
    if left == 0 or up == 0:
        end = left + up
        use.append(rest | end << down)
        if j < c - 1:
            use.append(rest | end << right)
        if end == 3:
            if rest == 0:
                use.append(done)
        elif finals < 2:
            use.append(rest | 3 << 2 * partner(state, j if left else j + 1))
    elif left == 3 and up == 3:
        if rest == 0 and j == 0:
            use.append(done)
    elif left == 3:
        use.append(rest | 3 << 2 * partner(state, j + 1))
    elif up == 3:
        use.append(rest | 3 << 2 * partner(state, j))
    elif left == 1 and up == 1:
        use.append(rest ^ 3 << 2 * partner(state, j + 1))
    elif left == 2 and up == 2:
        use.append(rest ^ 3 << 2 * partner(state, j))
    elif left == 2 and up == 1:
        use.append(rest)
    return None, use


def best_walks(r, c, honey, reports):
    # reports: list of (a, b, x). Return the list of answers.
    done = 4 ** (c + 1)
    # number the states that can be reached at each column, and write down all moves between them
    number = [{} for _ in range(c)]
    skips, uses = [[] for _ in range(c)], [[] for _ in range(c)]
    number[0][0] = 0
    todo = [(0, 0)]
    while todo:
        j, state = todo.pop()
        after = (j + 1) % c
        skip, use = moves(state, j, c)
        for s, into in [(skip, skips[j])] + [(s, uses[j]) for s in use]:
            if s is None:
                continue
            if after == 0 and s != done:
                s <<= 2
            if s not in number[after]:
                number[after][s] = len(number[after])
                todo.append((after, s))
            into.append((number[j][state], number[after][s]))

    front = [[0] + [NONE] * (len(number[0]) - 1)]
    for i in range(r):
        for j in range(c):
            now, new = front[-1], [NONE] * len(number[(j + 1) % c])
            for a, b in skips[j]:
                if now[a] > new[b]:
                    new[b] = now[a]
            value = honey[i][j]
            for a, b in uses[j]:
                x = now[a] + value
                if x > new[b]:
                    new[b] = x
            front.append(new)  # viz: box

    back = [NONE] * len(number[0])
    back[number[0][done]] = 0
    through, avoid = [NONE] * (r * c), [NONE] * (r * c)
    for t in range(r * c - 1, -1, -1):
        j = t % c
        now, old = front[t], [NONE] * len(number[j])
        best = NONE
        for a, b in skips[j]:
            x = back[b]
            if x > old[a]:
                old[a] = x
            if now[a] + x > best:
                best = now[a] + x
        avoid[t] = best
        best = NONE
        value = honey[t // c][j]
        for a, b in uses[j]:
            x = back[b]
            if now[a] + x > best:
                best = now[a] + x
            x += value
            if x > old[a]:
                old[a] = x
        through[t] = best
        back = old
    return [max(avoid[a * c + b], through[a * c + b] + x) for a, b, x in reports]


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, q = data[:3]
    honey = [data[3 + i * c:3 + i * c + c] for i in range(r)]
    rest = data[3 + r * c:]
    reports = list(zip(rest[0::3], rest[1::3], rest[2::3]))
    print("\n".join(map(str, best_walks(r, c, honey, reports))))


main()
