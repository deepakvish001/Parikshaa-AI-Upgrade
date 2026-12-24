import sys


def root(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def backup_ready(n, generators, cables):
    # cables is a list of (a, b). Return the number of cables needed, 0, or -1.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    power = [False] * (n + 1)
    for t in generators:
        power[t] = True
    dark = n - len(generators)
    if dark == 0:
        return 0
    for number, (a, b) in enumerate(cables, 1):
        ra, rb = root(parent, a), root(parent, b)
        if ra != rb:
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            if not (power[ra] and power[rb]):
                dark -= 1
            power[ra] = power[ra] or power[rb]
            parent[rb] = ra
            size[ra] += size[rb]
        rb = root(parent, b)  # viz: cable
        if dark == 0:
            return number
    return -1


def main():
    data = iter(sys.stdin.read().split())
    n, g, m = int(next(data)), int(next(data)), int(next(data))
    generators = [int(next(data)) for _ in range(g)]
    cables = [(int(next(data)), int(next(data))) for _ in range(m)]
    print(backup_ready(n, generators, cables))


main()
