import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, size, prices, kind = A[0], A[1], A[2], A[3], A[4]
out, live, last, fresh = [], [], {}, []
ids = rng.sample(range(1, 4 * n + 1), n)
readers = ["ravi", "meena", "salim"]
lead = n // 3 if kind != "empty" else 0
while len(out) < n:
    r = rng.random()
    if len(out) < lead or r < 0.25:
        k = ids.pop()
        price = rng.randint(1, prices) * (10**6 // prices if kind == "high" else 1)
        out.append(f"add {k} {price}")
        live.append((k, price))
    elif r < 0.5 and live:
        # Most often a row high in the list goes: the one a cursor has just named.
        live.sort(key=lambda row: (-row[1], row[0]))
        at = rng.randrange(min(len(live), 2 * size + 1)) if kind == "top" else rng.randrange(len(live))
        out.append(f"del {live.pop(at)[0]}")
    elif r < 0.6 or not last:
        who = rng.choice(readers)
        last[who] = True
        out.append(f"first {who}")
    else:
        out.append(f"next {rng.choice(sorted(last))}")
print(len(out) + 1)
print(size)
print("\n".join(out))
