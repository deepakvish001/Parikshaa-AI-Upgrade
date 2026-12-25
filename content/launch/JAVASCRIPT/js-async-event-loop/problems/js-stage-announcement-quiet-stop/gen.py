import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
ms = A[3]
kmax = A[4]
if kind == "hugems":
    ms = 1000
out = [f"{q} {ms}"]
def delay():
    r = rng.random()
    if r < 0.2: return ms
    if r < 0.24: return ms + 1
    if r < 0.28: return 0
    return rng.randint(0, ms)
for s in range(q):
    k = rng.randint(0, kmax)
    stop = 0
    if kind == "leave" or rng.random() < 0.2:
        stop = rng.randint(1, max(1, k))
    if kind == "full": k, stop = kmax, 0
    out.append(f"{k} {stop}")
    for i in range(k):
        d = delay()
        c = rng.randint(0, 2 * ms) if rng.random() < 0.6 else 0
        if kind == "holds": c = rng.randint(ms, min(2000, 3 * ms))
        if kind == "full": d = rng.randint(0, ms)
        out.append(f"{min(d,2000)} {rng.randint(1,1000)} {min(c,2000)}")
    how = rng.choice(["end", "err", "hang"])
    if kind in ("err", "end", "hang"): how = kind
    e = 0 if how == "hang" else min(2000, delay())
    out.append(f"{how} {e}")
print("\n".join(out))
