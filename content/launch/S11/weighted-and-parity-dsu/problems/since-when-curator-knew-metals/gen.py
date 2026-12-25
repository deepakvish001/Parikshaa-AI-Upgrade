import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
metal = [rng.randint(0, 1) for _ in range(n + 1)]
order = list(range(1, n + 1))
rng.shuffle(order)

def test(a, b, lie=0.0):
    t = metal[a] ^ metal[b]
    if rng.random() < lie:
        t ^= 1
    print(1, a, b, t)

def ask(a, b):
    print(2, a, b)

if kind in ("chain", "rchain", "shuffled"):
    m = min(n - 1, q // 2)
    name = order if kind == "shuffled" else list(range(1, n + 1))
    for i in range(m):
        a, b = name[i], name[i + 1]
        if kind == "rchain":
            a, b = b, a
        test(a, b)
    for i in range(q - m):
        if i % 3 == 0:
            ask(name[0], name[m])
        elif i % 3 == 1:
            ask(name[0], name[rng.randint(0, m)])
        else:
            ask(name[1 % n], name[0])
elif kind == "halves":
    done = 0
    step = 1
    while done < q // 2 and step < n:
        for start in range(1, n - step + 1, 2 * step):
            if done >= q // 2:
                break
            test(start, start + step)
            done += 1
        step *= 2
    for i in range(q - done):
        a = rng.randint(1, n)
        ask(a, rng.randint(1, n) if i % 2 else max(1, min(n, a + rng.choice([-1, 1, 2]))))
else:
    lie = {"lies": 0.45, "random": 0.2}.get(kind, 0.1)
    share = {"asks": 0.75, "same": 0.5}.get(kind, 0.5)
    for i in range(q):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if kind == "same" and rng.random() < 0.4:
            b = a
        if i == q - 1 or rng.random() < share:
            ask(a, b)
        else:
            test(a, b, lie)
