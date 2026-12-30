import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, size, life, limit, have, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]


def lit_by(pin):
    return {pin % size, pin // 7 % size, pin % 1000 * 13 % size}


real = {}
while len(real) < have:
    real[rng.randint(100000, 999999)] = f"o{len(real) + 1}"
out = [f"have {pin} {office}" for pin, office in real.items()]
on = set().union(*[lit_by(pin) for pin in real])
passing = []
for _ in range(40000):
    pin = rng.randint(100000, 999999)
    if pin not in real and lit_by(pin) <= on:
        passing.append(pin)
    if len(passing) == limit + 3:
        break
now, start = 0, rng.randint(100000, 900000)
while len(out) < n:
    now += rng.choice([0, 0, 0, 1, 1, 2]) if rng.random() < 0.95 else max(1, life // 2)
    r = rng.random()
    if r < 0.05 and passing:
        pin = rng.choice(passing)
        if pin not in real:
            real[pin] = f"n{len(out)}"
            out.append(f"open {now} {pin} {real[pin]}")
    elif r < 0.08:
        pin = rng.randint(100000, 999999)
        if pin not in real:
            real[pin] = f"n{len(out)}"
            out += [f"open {now} {pin} {real[pin]}", f"look {now} {pin}"]
            passing.append(pin)
    elif r < 0.13 and len(real) > 1:
        pin = rng.choice(list(real))
        del real[pin]
        passing.append(pin)
        out.append(f"close {now} {pin}")
    elif r < 0.2 and real:
        out.append(f"look {now} {rng.choice(list(real))}")
    elif r < (0.75 if kind == "scan" else 0.3) or not passing:
        start = 100000 + (start - 100000 + 1) % 900000
        out.append(f"look {now} {start}")
    else:
        out.append(f"look {now} {rng.choice(passing[-limit - 3:])}")
out = out[:n]
print(len(out) + 1)
print(size, life, limit)
print("\n".join(out))
