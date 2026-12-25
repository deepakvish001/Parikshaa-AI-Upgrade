import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
small = n <= 12
T = rng.choice([1, 2, 3, 5]) if small else rng.choice([1, 7, 10**9, 12345])
if kind == "zero":
    T = 0
if kind == "big":
    T = 10**9
pos = [rng.randint(0, 3) * T for _ in range(n + 1)]
if kind == "zero":
    pos = [rng.randint(0, 2) for _ in range(n + 1)]
if kind == "big":
    pos = [i * 10**9 for i in range(n + 1)]
print(n, q, T)
order = list(range(1, n + 1))
rng.shuffle(order)

def note(a, b, d=None):
    if d is None:
        d = pos[b] - pos[a]
    print(a, b, max(-10**9, min(10**9, d)))

m = min(n - 1, q)
if kind == "grow":
    for i in range(1, m + 1):
        note(i + 1, i, 0 if i % 2 else T)
        pos[i] = 0
    for i in range(q - m):
        note(rng.randint(1, m + 1), rng.randint(1, m + 1), 0)
elif kind == "halves":
    done = 0
    step = 1
    while done < q and step < n:
        for start in range(1, n - step + 1, 2 * step):
            if done == q:
                break
            note(start, start + step, rng.choice([0, T]))
            done += 1
        step *= 2
    for i in range(q - done):
        note(rng.randint(1, n), rng.randint(1, n), rng.choice([0, T]))
elif kind == "big":
    for i in range(1, m + 1):
        note(i, i + 1)
    for i in range(q - m):
        a = rng.randint(1, n)
        note(a, min(n, a + rng.randint(0, 1)))
elif kind == "star":
    for i in range(q):
        note(1, 2 + i % max(1, n - 1) if n > 1 else 1, rng.choice([0, T, -T]))
else:
    for i in range(q):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if kind == "liar" and rng.random() < 0.4:
            note(a, b, rng.choice([-T, 0, T]))
        elif kind == "zero" or kind == "random":
            if rng.random() < 0.15:
                note(a, b, rng.randint(-3, 3))
            else:
                note(a, b)
        else:
            note(a, b)
