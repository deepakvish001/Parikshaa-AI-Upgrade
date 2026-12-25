import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def val():
    if kind == "limits":
        return rng.choice([-10**6, 10**6, rng.randint(-10**6, 10**6)])
    return rng.randint(-9, 9)
pool = {"mix": "vpfrttbd", "radio": "tttp", "ready": "vfrbd", "plain": "pppf", "bad": "bdrt", "limits": "vprtbd", "pend": "ptpv"}[kind]
rows = []
for i in range(n):
    k = rng.choice(pool)
    if k in "pt":
        rows.append(k)
    elif k == "d":
        rows.append(f"d {val()} {val()}")
    else:
        rows.append(f"{k} {val()}")
waiting = [i + 1 for i, r in enumerate(rows) if r in ("p", "t")]
def event(i):
    h = rng.choice(["ok", "ok", "no", "both"])
    return f"{i} {h} {val()} {val()}" if h == "both" else f"{i} {h} {val()}"
ev = []
if n:
    if kind == "radio" and waiting:
        hot = rng.choice(waiting)
        ev = [event(hot) for _ in range(min(q, 3))]
    order = waiting[:]
    if kind != "pend":
        rng.shuffle(order)
        ev += [event(i) for i in order][: q - len(ev)]
    while len(ev) < q and rng.random() < (0.97 if kind != "pend" else 0.9):
        ev.append(event(rng.choice(waiting) if waiting else rng.randint(1, n)))
print(n, len(ev))
for r in rows:
    print(r)
for e in ev:
    print(e)
