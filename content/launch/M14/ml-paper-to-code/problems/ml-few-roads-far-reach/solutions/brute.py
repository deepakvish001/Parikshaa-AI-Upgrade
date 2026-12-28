import sys


def sq(u, v):
    return sum((a - b) ** 2 for a, b in zip(u, v))


def walk(pts, out, s, q, size):
    pool = [s]
    seen = []
    while True:
        todo = [i for i in pool if i not in seen]
        if not todo:
            return pool, seen
        now = min(todo, key=lambda i: (sq(pts[i], q), i))
        seen.append(now)
        pool = sorted(set(pool) | out[now], key=lambda i: (sq(pts[i], q), i))[:size]


def trim(pts, out, p, extra, a, cap):
    left = (set(extra) | out[p]) - {p}
    out[p] = set()
    while left:
        c = min(left, key=lambda i: (sq(pts[i], pts[p]), i))
        out[p].add(c)
        if len(out[p]) == cap:
            return
        left = {x for x in left if x != c and a * a * sq(pts[c], pts[x]) > 100 * sq(pts[p], pts[x])}


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, d, cap, size, tenths, m, k = data[at:at + 7]
        at += 7
        pts = [data[at + i * d:at + i * d + d] for i in range(n)]
        at += n * d
        order = data[at:at + n]
        at += n
        qs = [data[at + i * d:at + i * d + d] for i in range(m)]
        at += m * d
        s = min(range(n), key=lambda i: (sum(sq(pts[i], v) for v in pts), i))
        print(s)
        out = [{(i + j) % n for j in range(1, min(cap, n - 1) + 1)} for i in range(n)]
        for a in (10, tenths):
            for p in order:
                _, seen = walk(pts, out, s, pts[p], size)
                trim(pts, out, p, seen, a, cap)
                for j in sorted(out[p]):
                    out[j].add(p)
                    if len(out[j]) > cap:
                        trim(pts, out, j, [], a, cap)
            print(*([sum(len(o) for o in out)] + sorted(out[s])))
        hits = 0
        for q in qs:
            pool, seen = walk(pts, out, s, q, size)
            print(*([len(seen)] + pool[:k]))
            true = sorted(range(n), key=lambda i: (sq(pts[i], q), i))[:k]
            hits += len(set(true) & set(pool[:k]))
        print(hits)


main()
