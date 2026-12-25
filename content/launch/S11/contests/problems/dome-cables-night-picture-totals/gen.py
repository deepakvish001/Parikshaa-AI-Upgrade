import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
ev = []
live = []
have = {}
def lay(a, b):
    k = (min(a, b), max(a, b))
    if a == b or k in have:
        return False
    have[k] = len(live)
    live.append(k)
    ev.append((1, a, b))
    return True
def cut(pos):
    k = live[pos]
    live[pos] = live[-1]
    have[live[pos]] = pos
    live.pop()
    del have[k]
    a, b = k
    if rng.random() < 0.5:
        a, b = b, a
    ev.append((2, a, b))
def send(u=None):
    ev.append((3, u or rng.randint(1, n), rng.choice([1, 10**6, rng.randint(1, 10**6)])))
if kind in ("chain", "chaincut", "star"):
    order = list(range(1, n + 1))
    rng.shuffle(order)
    for i in range(1, min(n, q // 2 + 1)):
        lay(order[0] if kind == "star" else order[i - 1], order[i])
    while len(ev) < q:
        if kind == "chaincut" and live and len(ev) % 10 == 0:
            a, b = live[rng.randrange(len(live))]
            cut(have[(a, b)])
            if len(ev) < q:
                lay(a, b)
        else:
            send(order[rng.randrange(max(1, min(n, q // 2)))])
else:
    while len(ev) < q:
        x = rng.random()
        if n > 1 and (x < (0.55 if kind == "grow" else 0.4)):
            a, b = rng.randint(1, n), rng.randint(1, n)
            if kind == "twins" and live and rng.random() < 0.5:
                b, a = a, rng.randint(1, n)
            lay(a, b)
        elif live and x < (0.6 if kind == "grow" else 0.68):
            a, b = live[rng.randrange(len(live))]
            cut(have[(a, b)])
            if kind == "twins" and len(ev) < q and rng.random() < 0.6:
                lay(b, a)
        else:
            send()
ev = ev[:q]
print(n, len(ev))
for e in ev:
    print(*e)
