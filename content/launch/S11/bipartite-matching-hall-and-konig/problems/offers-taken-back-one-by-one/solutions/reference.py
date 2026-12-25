import sys


def roles_after_drops(a, b, pairs, drops):
    # pairs[i] = (actor, role) from 1; drops = offer numbers from 1. Return q + 1 answers.
    adj = [0] * a
    role_of = [-1] * a
    owner = [-1] * b
    par = [0] * b
    reached = [True] * a
    seen = 0
    size = 0

    def augment(y):
        while y >= 0:
            x = par[y]
            following = role_of[x]
            role_of[x] = y
            owner[y] = x
            y = following

    def grow(stack):
        nonlocal seen
        while stack:
            x = stack.pop()
            new = adj[x] & ~seen
            while new:
                low = new & -new
                new ^= low
                y = low.bit_length() - 1
                seen |= low
                par[y] = x
                z = owner[y]
                if z < 0:
                    augment(y)
                    return True
                reached[z] = True
                stack.append(z)
        return False

    def add(x, y):
        nonlocal seen, size, reached
        adj[x] |= 1 << y  # viz: add
        if not reached[x] or seen >> y & 1:
            return
        seen |= 1 << y
        par[y] = x
        z = owner[y]
        if z < 0:
            augment(y)
        else:
            reached[z] = True
            if not grow([z]):
                return
        size += 1
        seen = 0
        reached = [r < 0 for r in role_of]
        grow([u for u in range(a) if reached[u]])

    gone = set(drops)
    for i, (x, y) in enumerate(pairs):
        if i + 1 not in gone:
            add(x - 1, y - 1)
    answers = [size]
    for d in reversed(drops):
        x, y = pairs[d - 1]
        add(x - 1, y - 1)
        answers.append(size)  # viz: rec
    answers.reverse()
    return answers


def main():
    data = sys.stdin.read().split()
    a, b, k, q = map(int, data[:4])
    pairs = [(int(data[4 + 2 * i]), int(data[5 + 2 * i])) for i in range(k)]
    drops = [int(x) for x in data[4 + 2 * k:]]
    print(*roles_after_drops(a, b, pairs, drops))


main()
