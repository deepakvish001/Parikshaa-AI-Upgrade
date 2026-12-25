import sys


def diya_moves(n, a, b):
    # Return a list of (i, j, s), or None if the pattern cannot be made.
    m = len(a)
    gap = sum(a) - sum(b)
    if gap % n:
        return None
    shift = None
    probe = sorted(a)
    other = sorted(b)
    for k in range(-m, m + 1):
        left = 0
        for place in range(m):
            turns, at = divmod(place + k, m)
            left += other[at] + turns * n - probe[place]
        if left == 0:
            shift = k
    order = sorted(range(m), key=a.__getitem__)
    goal = sorted(b)
    walk = [0] * m
    for place, diya in enumerate(order):
        turns, at = divmod(place + shift, m)
        walk[diya] = goal[at] + turns * n - a[diya]  # viz: target
    plus = [i for i in order if walk[i] > 0]
    minus = [i for i in order if walk[i] < 0]
    plan = []
    x = y = 0
    while x < len(plus):
        i, j = plus[x], minus[y]
        s = min(walk[i], -walk[j])
        walk[i] -= s
        walk[j] += s
        plan.append((i + 1, j + 1, s))  # viz: pair
        if walk[i] == 0:
            x += 1
        if walk[j] == 0:
            y += 1
    return plan


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + m]]
    b = [int(x) for x in data[2 + m:2 + 2 * m]]
    plan = diya_moves(n, a, b)
    if plan is None:
        print(-1)
        return
    print(sum(line[2] for line in plan), len(plan))
    for line in plan:
        print(*line)


main()
