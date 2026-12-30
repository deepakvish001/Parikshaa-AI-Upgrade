import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, servers, lease, kind = A[0], A[1], A[2], A[3], A[4]
out, now, live, count, answers = [], 0, [], {}, 0
key, k = "c1", 1
while len(out) < n:
    now += rng.choice([0, 0, 1, max(1, lease // 2), lease - 1, lease] if kind != "quick" else [0, 0, 1, 1])
    a, b = rng.sample(range(1, servers + 1), 2)
    if rng.random() < (0.12 if kind != "long" else 0.03):
        k += 1
    key = f"c{k if rng.random() < 0.8 else rng.randint(max(1, k - 2), k)}"
    r = rng.random()
    top = count.get(key, 0)
    if top == 0 or r < 0.5:
        if rng.random() < 0.45:
            out.append(f"race {now} {key} {a} {b}")
        else:
            out.append(f"begin {now} {key} {a}")
        count[key] = top + 1
    else:
        run = max(1, top - rng.choice([0, 0, 0, 1, 1, 2]))
        answers += 1
        ans = "fail" if rng.random() < (0.75 if kind != "quick" else 0.4) else f"B{answers}"
        if rng.random() < 0.5:
            out.append(f"late {now} {key} {run} {ans} {b}")
        else:
            out.append(f"finish {now} {key} {run} {ans}")
print(len(out) + 1)
print(servers, lease)
print("\n".join(out))
