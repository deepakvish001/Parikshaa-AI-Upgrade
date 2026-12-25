import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]


def one(n):
    if kind == "random":
        return n, rng.randint(1, n), rng.randint(1, n), [rng.randint(0, n) for _ in range(n)]
    if kind == "forest":
        nxt = [rng.choice([0] + [rng.randint(i + 1, n)] * 4) if i < n else 0 for i in range(1, n + 1)]
        return relabel(n, 1 + rng.randrange(max(1, n // 2)), 1 + rng.randrange(max(1, n // 2)), nxt)
    ids = list(range(1, n + 1))
    nxt = [0] * n

    def take(k):
        part = ids[: max(0, k)]
        del ids[: max(0, k)]
        return part

    def chain(part, end):
        for x, y in zip(part, part[1:] + [end]):
            nxt[x - 1] = y

    def cut(total, parts):
        marks = sorted(rng.randint(0, total) for _ in range(parts - 1))
        return [y - x for x, y in zip([0] + marks, marks + [total])]

    if n < 4:
        return n, 1, rng.randint(1, n), [rng.randint(0, n) for _ in range(n)]
    if kind in ("vee", "lolly", "entry", "ring", "mixed", "apart", "inside"):
        head_a, head_b = take(1), take(1)
        ta, tb, s, c = cut(n - 2, 4)
        if kind == "entry":
            s, c = 0, c + s
        if kind == "ring":
            c, ta, tb, s = c + s + ta // 2, ta - ta // 2, tb, 0
        part_a = head_a + take(ta)
        part_b = head_b + take(tb)
        shared = take(s)
        loop = take(c)
        if kind == "vee":
            shared += loop
            chain(shared, 0)
            join = shared[0] if shared else 0
            chain(part_a, join)
            chain(part_b, join)
        elif kind in ("lolly", "entry", "ring"):
            if not loop:
                loop = [shared.pop()] if shared else [part_b.pop()] if len(part_b) > 1 else []
            if not loop:
                loop = [part_a.pop()]
            chain(loop, loop[0])
            if shared:
                chain(shared, loop[0])
            join_a = shared[0] if shared else loop[0]
            join_b = join_a
            if kind == "ring":
                join_a, join_b = rng.choice(loop), rng.choice(loop)
            chain(part_a, join_a)
            chain(part_b, join_b)
        elif kind == "mixed":
            chain(part_a + shared, 0)
            loop = loop + part_b
            chain(loop, loop[0])
            part_b = loop
        elif kind == "apart":
            first = part_a + shared
            second = part_b + loop
            chain(first, rng.choice([0, first[rng.randrange(len(first))]]))
            chain(second, rng.choice([0, second[rng.randrange(len(second))]]))
        else:
            whole = part_a + shared + loop + part_b
            chain(whole, rng.choice([0, whole[rng.randrange(len(whole))]]))
            part_b = [whole[rng.randrange(len(whole))]]
        a, b = part_a[0], part_b[0]
        if kind == "ring" or rng.random() < 0.5:
            a, b = b, a
        return relabel(n, a, b, nxt)
    half = n // 2
    if kind == "twoline":
        first, second = take(half), take(n - half)
        chain(first, 0)
        chain(second, 0)
        return relabel(n, first[0], second[0], nxt)
    if kind == "longlolly":
        first = take(half)
        second = take(n - half - n // 4)
        loop = take(n // 4)
        chain(loop, loop[0])
        chain(first, loop[0])
        chain(second, first[half // 2])
        return relabel(n, first[0], second[0], nxt)
    if kind == "longring":
        first = take(n // 4)
        second = take(n // 4)
        loop = take(n - 2 * (n // 4))
        chain(loop, loop[0])
        chain(first, loop[0])
        chain(second, loop[len(loop) // 2])
        return relabel(n, first[0], second[0], nxt)
    if kind == "tworings":
        first, second = take(half), take(n - half)
        chain(first, first[len(first) // 2])
        chain(second, second[len(second) // 2])
        return relabel(n, first[0], second[0], nxt)
    if kind == "lastone":
        first = take(half)
        second = take(n - half - 1)
        last = take(1)
        chain(last, 0)
        chain(first, last[0])
        chain(second, last[0])
        return relabel(n, first[0], second[0], nxt)
    raise ValueError(kind)


def relabel(n, a, b, nxt):
    if rng.random() < 0.15:
        return n, a, b, nxt
    name = [0] + rng.sample(range(1, n + 1), n)
    out = [0] * n
    for i in range(1, n + 1):
        out[name[i] - 1] = name[nxt[i - 1]]
    return n, name[a], name[b], out


print(t)
for _ in range(t):
    m, a, b, nxt = one(n)
    print(m, a, b)
    print(*nxt)
