import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, count, lease, pause, tries, workers, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out, names, groups = [], [], {}
for i in range(1, count + 1):
    every = 0 if rng.random() < 0.2 else rng.choice([1, 2, 3]) * max(2, lease // 2)
    older = groups.setdefault(every, [])
    after = sorted(rng.sample(older, min(len(older), rng.choice([0, 1, 1, 2])))) if older else []
    at = rng.randint(0, lease)
    out.append(f"job j{i} {at} {every} {','.join('j%d' % a for a in after) or '-'}")
    older.append(i)
now, held = 0, {}
while len(out) < n:
    who = rng.randint(1, workers)
    now += rng.choice([0, 0, 1, 1, 2, max(1, lease // 3)] if kind != "frozen" else [0, 0, 0, 1, 1, 1, 2, max(1, lease // 2), lease])
    if who in held and rng.random() < 0.85:
        if rng.random() < 0.1:
            now = max(now, held[who] + rng.choice([lease - 1, lease]))
        fails = rng.random() < {"mix": 0.2, "frozen": 0.1, "sick": 0.55}[kind]
        out.append(f"{'bad' if fails else 'ok'} {now} w{who}")
        del held[who]
    else:
        out.append(f"claim {now} w{who}")
        held[who] = now
print(len(out) + 1)
print(lease, pause, tries)
print("\n".join(out))
