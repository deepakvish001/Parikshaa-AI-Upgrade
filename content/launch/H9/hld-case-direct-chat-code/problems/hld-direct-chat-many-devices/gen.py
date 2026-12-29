import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, batch, na, nb, kind = A[0], A[1], A[2], A[3], A[4], A[5]
da, db = [f"a{i}" for i in range(1, na + 1)], [f"b{i}" for i in range(1, nb + 1)]
devs = da + db
words = ["haan", "nahi", "chalo", "kal", "bus", "ghar", "chai", "ruko", "theek", "khet"]
out, top, sent, have, used = [], 0, {}, {d: 0 for d in devs}, {d: [] for d in devs}
while len(out) < n:
    d = rng.choice(devs)
    r = rng.random()
    if r < 0.3 or not top:
        if used[d] and rng.random() < (0.45 if kind == "repeat" else 0.2):
            key = rng.choice(used[d][-3:])
        else:
            key = f"k{len(used[d]) + 1}"
            used[d].append(key)
            top += 1
            sent[d, key] = rng.choice(words)
        out.append(f"send {d} {key} {sent[d, key]}")
    elif r < 0.52:
        x = have[d]
        if rng.random() < (0.5 if kind == "late" else 0.25):
            x = rng.randint(max(0, x - 6), x)
        out.append(f"sync {d} {x}")
        if rng.random() < 0.6:
            have[d] = max(have[d], min(top, x + batch))
    elif r < 0.6:
        x = rng.randint(max(0, have[d] - 4), have[d])
        out.append(f"read {d} {x}")
    elif r < 0.9:
        out.append(f"mark {rng.randint(max(1, top - (8 if n < 500 else 60)), top)}")
    else:
        out.append(f"unread {rng.choice(['asha', 'ravi'])}")
print(len(out) + 3)
print(batch)
print("asha", *da)
print("ravi", *db)
print("\n".join(out))
