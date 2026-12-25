import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 10**6 if kind in ("limits",) else 9
def val():
    if kind == "limits":
        return rng.choice([-10**6, 10**6, rng.randint(-10**6, 10**6)])
    return rng.randint(-big, big)
rows = []
for i in range(n):
    if kind in ("pending", "lastfirst", "allok", "failearly", "failtail", "limits"):
        k = "p"
    elif kind == "ready":
        k = rng.choice("vf")
    elif kind == "mixready":
        k = rng.choice("vfr" if rng.random() < 0.6 else "vfp")
    else:
        k = rng.choice("vfrpppp")
    rows.append(k if k == "p" else f"{k} {val()}")
ev = []
if n:
    waiting = [i + 1 for i, r in enumerate(rows) if r == "p"]
    if kind in ("allok", "lastfirst", "limits", "failtail", "failearly"):
        order = waiting[:]
        if kind == "lastfirst":
            order.reverse()
        else:
            rng.shuffle(order)
        for i in order[:q]:
            ev.append(f"{i} ok {val()}")
        if kind == "failtail" and ev:
            ev[-1] = f"{ev[-1].split()[0]} no {val()}"
        if kind == "failearly" and ev:
            ev[0] = f"{ev[0].split()[0]} no {val()}"
        if kind == "failtail" and len(ev) > 2:
            ev.insert(1, f"{ev[0].split()[0]} no {val()}")
            ev = ev[:q]
    else:
        while len(ev) < q:
            i = rng.choice(waiting) if waiting and rng.random() < 0.8 else rng.randint(1, n)
            ev.append(f"{i} {'ok' if rng.random() < 0.85 else 'no'} {val()}")
print(n, len(ev))
for r in rows:
    print(r)
for e in ev:
    print(e)
