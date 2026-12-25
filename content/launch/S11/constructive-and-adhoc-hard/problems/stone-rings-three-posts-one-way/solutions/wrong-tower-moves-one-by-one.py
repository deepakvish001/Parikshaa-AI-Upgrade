import sys


def ring_moves(s, t):
    # Return the smallest number of moves from s to t, modulo 1000000007.
    mod = 1000000007
    n = len(s)
    one = [0] * (n + 1)
    two = [0] * (n + 1)
    for m in range(1, n + 1):
        one[m] = (2 * two[m - 1] + 1) % mod
        two[m] = (2 * two[m - 1] + one[m - 1] + 2) % mod

    def carry(m, steps):
        if m == 0:
            return 0
        if steps == 1:
            return 2 * carry(m - 1, 2) + 1
        return carry(m - 1, 2) + 1 + carry(m - 1, 1) + 1 + carry(m - 1, 2)

    def gather(at, rings, post):
        cost = 0
        for i in range(rings - 1, -1, -1):
            here = at[i]  # viz: ring
            if here == post:
                continue
            if (post - here) % 3 == 1:
                cost += 1 + carry(i, 2)
            else:
                cost += 2 + one[i] + two[i]
            post = (here + 2) % 3
        return cost % mod

    now = ["ABC".index(c) for c in s]
    goal = ["ABC".index(c) for c in t]
    top = n - 1
    while top >= 0 and now[top] == goal[top]:
        top -= 1
    if top < 0:
        return 0
    start = now[top]
    steps = (goal[top] - start) % 3
    other = (start + 2) % 3
    mirrored = [(3 - p) % 3 for p in goal]
    first = gather(now, top, other)
    if steps == 1:
        return (first + 1 + gather(mirrored, top, (3 - other) % 3)) % mod
    return (first + 2 + one[top] + gather(mirrored, top, (3 - start) % 3)) % mod


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(ring_moves(data[1 + 2 * i], data[2 + 2 * i]))


main()
