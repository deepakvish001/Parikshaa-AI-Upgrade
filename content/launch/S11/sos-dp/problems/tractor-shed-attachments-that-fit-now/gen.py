import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, m, kind = A[1], A[2], A[3]
full = (1 << m) - 1
shed = []
rows = []
def put(x):
    shed.append(x)
    rows.append("+ %d" % x)
def take():
    i = rng.randrange(len(shed))
    shed[i], shed[-1] = shed[-1], shed[i]
    rows.append("- %d" % shed.pop())
pool = [rng.randrange(full + 1) for _ in range(3)]
for i in range(q - 1):
    r = rng.random()
    if kind == "random":
        if r < 0.4: put(rng.randrange(full + 1))
        elif r < 0.6 and shed: take()
        else: rows.append("? %d" % rng.randrange(full + 1))
    elif kind == "same":
        if i < q * 3 // 4: put(0 if i % 20 else full)
        elif r < 0.2 and shed: take()
        else: rows.append("? %d" % rng.choice([0, full]))
    elif kind == "few":
        if r < 0.45: put(rng.choice(pool))
        elif r < 0.65 and shed: take()
        else: rows.append("? %d" % (rng.choice(pool) | rng.choice([0, 1 << rng.randrange(m)])))
    elif kind == "small":
        if i < q // 2: put(rng.randrange(full + 1) & rng.randrange(full + 1) & rng.randrange(full + 1))
        else: rows.append("? %d" % (full if r < 0.5 else full ^ (1 << rng.randrange(m))))
    elif kind == "churn":
        if not shed or r < 0.3: put(rng.choice(pool + [0, full]))
        elif r < 0.6: take()
        else: rows.append("? %d" % (full if r < 0.8 else rng.choice(pool)))
    else:
        if i < q // 2: put(rng.randrange(full + 1))
        else: rows.append("? %d" % (full ^ (rng.randrange(full + 1) & rng.randrange(full + 1) & rng.randrange(full + 1))))
rows.append("? %d" % full)
print(q, m)
print("\n".join(rows))
