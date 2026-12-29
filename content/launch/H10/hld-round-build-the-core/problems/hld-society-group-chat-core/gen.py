import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, users, groups, kind = A
names = ["asha", "ravi", "meena", "john", "farah", "gopal", "tara", "imran"] + [f"flat{i}" for i in range(1, 33)]
names = names[:users]
places = ["roof", "gate", "water", "lift", "garden", "parking", "pool", "gym", "terrace", "office"][:groups]
out, last, posts, k = [], {g: 0 for g in places}, [], 0
for g in places:
    for u in names:
        if rng.random() < 0.55 and len(out) < n // 3:
            out.append(f"join {g} {u}")
while len(out) < n:
    r, g, u = rng.random(), rng.choice(places), rng.choice(names)
    if r < (0.45 if kind == "talk" else 0.3):
        if posts and rng.random() < 0.2:
            out.append(rng.choice(posts[-5:]))
        else:
            k += 1
            last[g] += 1
            posts.append(f"post {g} {u} {rng.choice(['x', 'y', 'z']) if rng.random() < 0.15 else 'm' + str(k)} word{k}")
            out.append(posts[-1])
    elif r < 0.6:
        out.append(f"{'online' if rng.random() < 0.65 else 'offline'} {u}")
    elif r < 0.78:
        out.append(f"{rng.choice(['got', 'got', 'read'])} {u} {g} {max(1, last[g] * 3 // 4 + rng.randint(-3, 3))}")
    elif r < 0.9:
        out.append(f"unread {u}")
    elif rng.random() < (0.5 if kind == "moving" else 0.3):
        out.append(f"leave {g} {u}")
        if rng.random() < 0.5:
            if rng.random() < 0.6:
                k += 1
                last[g] += 1
                out.append(f"post {g} {rng.choice(names)} m{k} word{k}")
            out += [f"join {g} {u}", f"unread {u}"]
    else:
        out.append(f"join {g} {u}")
out = out[:n]
print(len(out))
print("\n".join(out))
