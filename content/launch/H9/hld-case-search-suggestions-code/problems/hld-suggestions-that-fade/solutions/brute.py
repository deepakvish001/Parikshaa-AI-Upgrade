q = int(input())
k, keep, period, m = [int(x) for x in input().split()]
names = [input().split() for _ in range(m)]
counts = [0] * m
blocked = [False] * m
today = 0
picture = None


def walk_to(now):
    """Every period between the last line and this one halves every count."""
    global today
    while today < now // period:
        today += 1
        if not any(counts):
            today = now // period
        for i in range(m):
            counts[i] //= 2


for _ in range(q - 1 - m):
    kind, *rest = input().split()
    if kind == "search":
        walk_to(int(rest[0]))
        for i in range(m):
            if rest[1] in names[i]:
                counts[i] += 1
    elif kind == "build":
        walk_to(int(rest[0]))
        picture = [(-counts[i], names[i][0], i) for i in range(m) if counts[i] > 0 and not blocked[i]]
    elif kind == "ask":
        fits = [x for x in picture or [] if any(s.startswith(rest[0]) for s in names[x[2]])]
        best = [x for x in sorted(fits)[:keep] if not blocked[x[2]]]
        print(" ".join(x[1] for x in best[:k]) or "none")
    else:
        for i in range(m):
            if names[i][0] == rest[0]:
                blocked[i] = kind == "block"
