import sys


def safe_losses(a, b, pairs):
    # pairs[i] = (actor, costume) from 1. Return the largest safe t, or -1.
    adj = [0] * a
    for x, y in pairs:
        adj[x - 1] |= 1 << (y - 1)
    owner = [-1] * b
    seen = 0

    def place(row, holder):
        nonlocal seen
        new = row & ~seen
        while new:
            low = new & -new
            seen |= low
            y = low.bit_length() - 1
            if owner[y] < 0 or place(adj[owner[y]], owner[y]):
                owner[y] = holder
                return True
            new = row & ~seen
        return False

    for x in range(a):
        seen = 0
        if not place(adj[x], x):
            return -1
    best = b
    for x in range(a):
        saved = owner[:]
        extra = 0
        while extra < best:
            seen = 0
            if not place(adj[x], x):
                break
            extra += 1  # viz: copy
        best = extra  # viz: best
        owner[:] = saved
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    a, b, k = data[:3]
    pairs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(k)]
    print(safe_losses(a, b, pairs))


sys.setrecursionlimit(10000)
main()
