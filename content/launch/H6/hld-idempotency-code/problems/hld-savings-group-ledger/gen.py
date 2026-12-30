import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
names = ["bank", "sita", "gauri", "lata", "radha"]
out, past, k = [], [], 0
while len(out) < n:
    r = rng.random()
    if r < 0.2:
        out.append(f"balance {rng.choice(names)}")
        continue
    if rng.random() < (0.5 if kind == "crash" else 0.2):
        out.append(rng.choice(["crash before", "crash after"]))
    if past and rng.random() < 0.45:
        move = rng.choice(past[-4:])
    else:
        k += 1
        a, b = rng.sample(names, 2)
        if rng.random() < 0.3:
            a, b = "bank", rng.choice(names[1:])
        move = f"move t{k} {a} {b} {rng.randint(1, 9) * (10 if kind != 'big' else 100000)}"
        past.append(move)
    out.append(move)
    if rng.random() < 0.4:
        out.append(move)
out = out[:n]
print(len(out))
print("\n".join(out))
