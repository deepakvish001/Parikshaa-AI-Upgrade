import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]


def names(count):
    out = []
    while len(out) < count:
        if out and rng.random() < 0.3:
            w = (rng.choice(out) + rng.choice("aesz"))[:10]
        else:
            w = "".join(rng.choice("abcdefghijklmnoprstuvyz") for _ in range(rng.randint(2, 7)))
        if w not in out:
            out.append(w)
    return out


out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m, q = (n, n) if full else (rng.randint(1, n), rng.randint(1, n))
    c = k if full else rng.randint(1, k)
    r = 12 if full else rng.randint(1, 6)
    words = names(c + r + 6)
    known, order, other = words[:c], words[c:c + r], words[c + r:]
    lost = {"mix": 0.15, "full": 0.1, "unseen": 0.7, "known": 0.0}[kind]
    old = [rng.choice(known) for _ in range(m)]
    pool = known if kind == "known" else known + order[:1]
    new = [rng.choice(other) if rng.random() < lost else rng.choice(pool) for _ in range(q)]
    size = [rng.choice(other + known[:1]) if rng.random() < lost else rng.choice(order) for _ in range(q)]
    out.append("%d %d %d" % (m, q, r))
    out += [" ".join(x) for x in (old, new, order, size)]
print("\n".join(out))
