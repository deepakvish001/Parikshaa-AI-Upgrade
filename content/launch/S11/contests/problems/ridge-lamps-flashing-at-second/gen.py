import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
B, T = 320, 100000
ev, on, count = [], [], 0
def lamp():
    if kind == "tiny":
        p = rng.randint(1, 4)
    elif kind == "small":
        p = rng.randint(1, B)
    elif kind == "large":
        p = rng.choice([B + 1, B + 2, rng.randint(B + 1, 3 * B), T])
    elif kind == "edge":
        p = rng.choice([B - 1, B, B + 1, 1, T])
    elif kind == "same":
        p = rng.choice([2, B + 1])
    else:
        p = rng.choice([rng.randint(1, 8), rng.randint(1, T), B])
    r = rng.randrange(p)
    if kind == "same":
        r = 1
    if kind == "edge" and p > 1:
        r = rng.choice([0, p - 1, T % p])
    return p, r
seen = []
for j in range(q):
    x = rng.random()
    if j == q - 1:
        x = 0.99
    if kind == "slow":
        x = 0.1 if j < q // 2 else 0.99
    if x < 0.45 or (not on and x < 0.65):
        p, r = lamp()
        count += 1
        on.append(count)
        seen.append((p, r))
        ev.append((1, p, r))
    elif x < 0.65 and on:
        k = rng.randrange(len(on))
        on[k], on[-1] = on[-1], on[k]
        ev.append((2, on.pop(), 0))
    else:
        t = rng.randint(0, 30)
        if seen and rng.random() < 0.7:
            p, r = rng.choice(seen)
            t = r + p * rng.randint(0, (T - r) // p)
            if rng.random() < 0.3:
                t = r + p * ((T - r) // p)
        elif kind == "edge":
            t = rng.choice([0, T, T - 1])
        ev.append((3, t, 0))
print(q)
for e in ev:
    print(*e)
