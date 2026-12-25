import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
kind = A[2]
def tree(n, shape):
    par = [0] * n
    for i in range(1, n):
        if shape == "path": par[i] = i - 1
        elif shape == "star": par[i] = 0
        elif shape == "binary": par[i] = (i - 1) // 2
        elif shape == "broom": par[i] = i - 1 if i < (n + 1) // 2 else (n + 1) // 2 - 1
        elif shape == "comb": par[i] = i - 1 if i < n // 2 else rng.randrange(max(1, n // 2))
        elif shape == "deep": par[i] = rng.randrange(max(0, i - 3), i)
        else: par[i] = rng.randrange(i)
    lab = list(range(2, n + 1))
    rng.shuffle(lab)
    lab = [1] + lab
    out = [0] * (n + 1)
    for i in range(1, n):
        out[lab[i]] = lab[par[i]]
    return out[2:], lab
shape = {"flip": "path", "open": "path", "topshut": "path", "heavy": "path", "churn": "deep", "nested": "comb"}.get(kind, kind)
par, lab = tree(n, shape)
q = 40000 if n > 1000 else rng.randint(12, 30)
events = []
hot = [lab[rng.randrange(1, n)] for _ in range(3)]
for i in range(q):
    deep = lab[rng.randrange(max(1, n - 10), n)]
    if kind == "open":
        events.append((2, deep))
    elif kind == "topshut":
        events.append((1, lab[1]) if i == 0 else (2, deep))
    elif kind == "heavy":
        if i % 500 == 0:
            events.append((1, lab[rng.randrange(1, min(n, 20))]))
        else:
            events.append((2, deep))
    elif kind == "flip":
        events.append((1, rng.choice(hot)) if rng.random() < 0.5 else (2, rng.choice([deep, lab[rng.randrange(n)]])))
    elif kind in ("churn", "nested") or n <= 1000:
        if rng.random() < 0.5:
            v = rng.choice(hot) if rng.random() < 0.4 else lab[rng.randrange(1, n)]
            events.append((1, v))
        else:
            events.append((2, lab[rng.randrange(n)]))
    else:
        if rng.random() < 0.3:
            events.append((1, lab[rng.randrange(1, n)]))
        else:
            events.append((2, lab[rng.randrange(n // 2, n)]))
if all(t == 1 for t, _ in events):
    events[-1] = (2, lab[n - 1])
print(n, len(events))
print(*par)
for t, v in events:
    print(t, v)
