import sys


def solve_rest(n, d, rods, fixed, value):
    need = list(d)
    x = [None] * n
    x[fixed] = value
    a, b = rods[fixed]
    need[a] -= value
    need[b] -= value
    changed = True
    while changed:
        changed = False
        for pan in range(n):
            open_rods = [j for j in range(n) if x[j] is None and pan in rods[j]]
            if len(open_rods) == 1:
                j = open_rods[0]
                x[j] = need[pan]
                other = rods[j][0] + rods[j][1] - pan
                need[other] -= need[pan]
                need[pan] = 0
                changed = True
    if None in x or any(need):
        return None
    return x


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    d = data[1:n + 1]
    rods = []
    for j in range(n):
        rods.append((data[n + 1 + 2 * j] - 1, data[n + 2 + 2 * j] - 1))
    fixed = 0
    for j in range(n):
        reached = {0}
        for _ in range(n):
            for k, (a, b) in enumerate(rods):
                if k != j and (a in reached or b in reached):
                    reached.add(a)
                    reached.add(b)
        if len(reached) == n:
            fixed = j
            break
    limit = sum(map(abs, d)) + 1
    best = None
    for value in range(-limit, limit + 1):
        x = solve_rest(n, d, rods, fixed, value)
        if x is not None:
            work = sum(map(abs, x))
            if best is None or work < best[0]:
                best = [work] + x
    print(*(best or [-1]))


main()
