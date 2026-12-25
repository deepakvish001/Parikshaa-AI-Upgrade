import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed q size alphabet share_of_adds [mode]
# "dups": a handful of names added again and again.
# "stems": names are beginnings of one long name, so a name and its longer forms are mixed.
# "edge": k is just at, or just past, the number of matching passengers.
# "live": one start asked after every few adds, so the answer keeps changing.
q, size, al, share = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else ""
def word(hi):
    return "".join(rng.choice(al) for _ in range(rng.randint(1, hi)))
if mode:
    long = (al * size)[:size]
    pool = [word(size) for _ in range(12)]
    rows, names = [], []
    for i in range(q):
        if i < q // 2 if mode == "edge" else (i % 4 != 3):
            if mode == "dups":
                s = rng.choice(pool)
            elif mode == "stems":
                s = long[:rng.randint(1, size)]
                if rng.randint(1, 3) == 1:
                    s = s[:-1] + rng.choice(al)
            else:
                s = word(size)
            names.append(s)
            rows.append("add " + s)
            continue
        if mode == "edge":
            p = word(2)
            count = sum(1 for s in names if s.startswith(p)) if i < q // 2 + 2000 else len(names) // len(al)
            k = count + rng.randint(0, 1)
        else:
            p = rng.choice(names)[:rng.randint(1, 3)] if mode != "live" else al[0]
            k = rng.randint(1, max(1, len(names) // (2 if mode == "live" else 12)))
        rows.append(f"ask {p} {max(1, min(40000, k))}")
    print(q)
    print("\n".join(rows))
    sys.exit()
rows = []
added = 0
for i in range(q):
    if rng.randint(1, 100) <= share and i < q - 1:
        rows.append("add " + word(size))
        added += 1
    else:
        rows.append(f"ask {word(2 if rng.randint(1, 4) > 1 else size)} {rng.randint(1, max(1, added // len(al)))}")
print(q)
print("\n".join(rows))
