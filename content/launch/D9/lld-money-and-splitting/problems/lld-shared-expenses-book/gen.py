import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "ravi", "meena", "kabir", "zoya", "tom"]
big = 1000000 if kind == "large" else 120
ids = ["s1", "s2", "s3", "s4"]
saved = {}
rows = [f"member {p}" for p in people[:4]]


def save(i):
    k = rng.randint(1, 5)
    how = rng.choice(["fixed", "exact", "fixed"] if kind == "own" else ["equal", "exact", "percent", "fixed"])
    if how == "equal":
        rows.append(f"equal {i}")
        saved[i] = (0, 0)
    elif how == "fixed":
        each = rng.randint(1, big // 6)
        rows.append(f"fixed {i} {each}")
        saved[i] = (k, k * each)
    elif how == "exact":
        a = [rng.randint(0, big // 6) for _ in range(k)]
        a[0] += 1
        rows.append(f"exact {i} {k} " + " ".join(map(str, a)))
        saved[i] = (k, sum(a))
    else:
        cuts = sorted(rng.sample(range(1, 100), k - 1))
        p = [y - x for x, y in zip([0] + cuts, cuts + [100])]
        if rng.random() < 0.15:
            p[0] = p[0] % 100 + 1
        rows.append(f"percent {i} {k} " + " ".join(map(str, p)))
        saved[i] = (k, 0)


for i in ids:
    save(i)
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.01:
        rows.append("new")
        rows.extend(f"member {p}" for p in people[:4])
    elif x < 0.06:
        rows.append("member " + rng.choice(people))
    elif x < 0.18:
        save(rng.choice(ids))
    elif x < 0.6:
        i = rng.choice(ids)
        k, total = saved[i]
        if k == 0 or rng.random() < 0.1:
            k = rng.randint(1, 5)
        if total == 0 or rng.random() < 0.15:
            total = rng.randint(1, big)
        pool = people if rng.random() < 0.2 else people[:5]
        rows.append(f"spend {rng.choice(people[:4])} {total} {i} {k} " + " ".join(rng.sample(pool, k)))
    elif x < 0.8:
        rows.append("balance " + rng.choice(people))
    else:
        rows.append("owes " + rng.choice(people) + " " + rng.choice(people))
rows = rows[:q - 1]
rows.append("balance asha")
print(q)
print("\n".join(rows))
