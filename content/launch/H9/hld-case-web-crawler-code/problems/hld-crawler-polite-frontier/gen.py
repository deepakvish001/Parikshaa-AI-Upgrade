import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, sites, machines, gap, deep, limit, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
names = [f"s{i}.in" for i in range(1, sites + 1)]
out = [f"host {s} m{rng.randint(1, machines) if i else 1}" for i, s in enumerate(names)]
now, trap, out_now, pool = 0, 0, 0, max(4, n // (3 * sites))
while len(out) < n:
    r = rng.random()
    if r < (0.45 if kind != "trap" else 0.55):
        if kind == "trap" and rng.random() < 0.6:
            trap += 1
            out.append(f"add {names[0]}/day{trap} {rng.randint(5, 9)} {min(30, trap % (deep + 4))}")
        else:
            d = rng.randint(0, deep) if rng.random() < 0.75 else rng.randint(deep + 1, deep + 4)
            out.append(f"add {rng.choice(names)}/p{rng.randint(1, pool)} {rng.choice([1, 1, 2, 5, 5, 9])} {d}")
        continue
    now += rng.choice([0, 0, 1, 1, 2, gap, max(1, gap - 1)])
    if out_now and r > 0.75:
        out_now -= 1
        out.append(f"{'busy' if rng.random() < (0.6 if kind == 'busy' else 0.25) else 'ok'} {now}")
    else:
        out_now = min(machines, out_now + 1)
        out.append(f"take {now}")
print(len(out) + 1)
print(gap, deep, limit)
print("\n".join(out))
