import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
COLUMNS = ["age", "phone", "class", "village"]
print(t)
for _ in range(t):
    codes = [f"G{i:02d}" for i in range(1, 40)] + ["\u0928\u0935-1"]
    rng.shuffle(codes)
    count = rng.randint(1, 6 if n < 400 else 14)
    top = max(2, n // (count + 1))
    alike = rng.choice([51, 60, 75, 80, 80, 90, 100])
    percent = rng.choice([0, 10, 20, 25, 50, 100])
    least = rng.choice([1, 1, 2, 3, 5])
    points = rng.choice([0, 5, 10, 20])
    fresh = iter(rng.sample(range(1, 20 * n + 100), 6 * n + 60))
    new = lambda k: [f"S{next(fresh)}" for _ in range(k)]
    last, now = {}, {}
    use = iter(codes)
    for _ in range(count):
        code, size = next(use), rng.randint(1, top)
        kids = new(size)
        last[code] = kids
        what = rng.choice({"mix": ["same", "same", "rename", "gone", "jump", "new"], "names": ["rename", "rename", "into", "split", "gone"], "sizes": ["jump", "limit", "limit", "same"], "blank": ["same", "same", "jump"]}[kind])
        if what == "same":
            now[code] = list(kids)
        elif what == "rename":
            lose = rng.choice([0, 0, size * (100 - alike) // 100, size * (100 - alike) // 100 + 1])
            stay = kids[min(lose, size - 1):]
            extra = rng.choice([0, 0, len(stay) * (100 - alike) // alike, len(stay) * (100 - alike) // alike + 1])
            now[next(use)] = stay + new(min(extra, size))
        elif what == "into":
            other, k = next(use), new(rng.randint(1, max(1, size)))
            last[other] = k
            now[next(use)] = kids + k
        elif what == "split":
            cut = rng.randint(0, size)
            for part in (kids[:cut], kids[cut:]):
                if part:
                    now[next(use)] = part
        elif what == "jump":
            now[code] = kids[: max(1, rng.randint(1, size))] if rng.random() < 0.5 else kids + new(rng.randint(1, size))
        elif what == "limit":
            d = max(1, percent * size // 100 + rng.choice([0, 0, 1]))
            now[code] = kids + new(min(d, size + 1)) if rng.random() < 0.5 or d >= size else kids[d:]
        elif what == "new":
            now[code] = list(kids)
            now[next(use)] = new(rng.randint(1, top))
    if not now:
        now[next(use)] = new(1)
    columns = rng.sample(COLUMNS, rng.randint(0 if kind != "blank" else 1, 3))
    p = {c: rng.choice([0, 0.1, 0.5]) for c in columns}
    q = {c: min(1, p[c] + rng.choice([0, 0, 0.05, 0.1, 0.4])) for c in columns}
    def rows(side, chance):
        out = []
        for code, kids in side.items():
            for x in kids:
                r = {"id": x, "school": code}
                for c in columns:
                    if rng.random() < chance[c]:
                        v = rng.choice([None, "", "ABSENT"])
                        if v != "ABSENT":
                            r[c] = v
                    else:
                        r[c] = rng.choice(["6", "7", "0"])
                out.append(r)
        rng.shuffle(out)
        return out
    print(json.dumps({"last": rows(last, p)[:1000], "now": rows(now, q)[:1000], "columns": columns, "limits": {"alike": alike, "percent": percent, "least": least, "points": points}}))
