import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, n, total, q, kind = A[1], A[2], A[3], A[4], A[5]
letters = "abcd"[:k]
if kind == "chain":
    # one long phrase of a, and b is banned alone: every state is forced
    banned = ["a" * (total - 1)] + (["b"] if k > 1 else [])
elif kind == "nested":
    base = "".join(rng.choice(letters) for _ in range(max(2, total // 8)))
    banned = [base, base[1:], base[2:] or base, base + letters[0]]
elif kind == "single":
    banned = list(letters)[: rng.randint(1, k)]
else:
    banned = []
    used = 0
    for i in range(n):
        if kind == "long":
            size = max(1, total // n)
        else:
            size = rng.randint(1, max(1, 2 * total // n))
        size = min(size, total - used)
        if size <= 0:
            break
        if kind == "free":
            size = max(size, 3)
            if used + size > total:
                break
        banned.append("".join(rng.choice(letters) for _ in range(size)))
        used += size
    if not banned:
        banned = [letters[0]]
child = [{}]
end = [False]
for p in banned:
    s = 0
    for c in p:
        if c not in child[s]:
            child[s][c] = len(child)
            child.append({})
            end.append(False)
        s = child[s][c]
    end[s] = True
go = [None] * len(child)
fail = [0] * len(child)
order = [0]
for s in order:
    end[s] = end[s] or end[fail[s]]
    go[s] = {}
    for c in letters:
        back = go[fail[s]][c] if s else 0
        t = child[s].get(c)
        if t is None:
            go[s][c] = back
        else:
            go[s][c] = t
            fail[t] = back
            order.append(t)
openings = []
room = 59999 if total > 1000 else 200
for i in range(q):
    if i == 0:
        openings.append("-")
        continue
    if kind == "chain":
        length = rng.randint(1, len(banned[0]) - 1) if len(banned[0]) > 1 else 1
        if i > 4:
            length = min(length, rng.randint(1, 12))
        length = min(length, room)
    else:
        length = rng.randint(1, max(1, min(12, room)))
    s, out = 0, []
    for _ in range(length):
        ok = [c for c in letters if not end[go[s][c]]]
        if not ok:
            break
        c = rng.choice(ok)
        out.append(c)
        s = go[s][c]
    if not out:
        openings.append("-")
        room -= 1
        continue
    room -= len(out)
    openings.append("".join(out))
    if room <= 0:
        break
print(k, len(banned), len(openings))
print("\n".join(banned))
print("\n".join(openings))
