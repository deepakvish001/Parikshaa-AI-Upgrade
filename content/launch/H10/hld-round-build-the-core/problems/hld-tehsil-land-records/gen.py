import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, N, copies, docs, kind = A
names = [f"plot{i}" for i in range(1, docs + 1)]
clerks = ["asha", "ravi", "meena"]
out, down, k = [], set(), 0
limit = {"calm": max(1, copies // 2), "storm": copies // 2 + 2}[kind]
while len(out) < n:
    r = rng.random()
    if r < 0.3:
        doc = rng.choice(names)
        i = (sum(map(ord, doc)) + rng.randrange(copies)) % N
        if down and (len(down) >= limit or rng.random() < 0.4):
            i = rng.choice(sorted(down))
            down.discard(i)
            out.append(f"back {i}")
        else:
            down.add(i)
            out.append(f"{rng.choice(['die', 'before', 'after', 'after', 'before'])} {i}")
        if rng.random() < 0.6:
            c = rng.choice(clerks)
            out += [f"read {c} {doc}"] if rng.random() < 0.5 else []
            k += 1
            out.append(f"save {c} {doc} t{k}")
    elif r < 0.55:
        out.append(f"read {rng.choice(clerks)} {rng.choice(names)}")
    elif r < 0.96:
        k += 1
        c, doc = rng.choice(clerks), rng.choice(names)
        out += [f"read {c} {doc}"] if rng.random() < 0.6 else []
        out.append(f"save {c} {doc} {'-' if rng.random() < 0.12 else 't' + str(k)}")
    else:
        out.append("look")
out = out[:n - 1] + ["look"]
print(len(out) + 1)
print(N, copies)
print("\n".join(out))
