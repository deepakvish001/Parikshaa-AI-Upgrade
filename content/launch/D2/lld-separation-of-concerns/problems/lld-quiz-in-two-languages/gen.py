import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
keys, at = [], []
while len(rows) < q - 1:
    x = rng.random()
    if not keys or x < (0.1 if kind != "one" else 0.04):
        n = rng.randint(1, 30 if kind == "long" else 7)
        keys.append("".join(rng.choice("abcd") for _ in range(n)))
        at.append(0)
        rows.append(f"quiz {keys[-1]} {rng.randint(3, 9) if kind == 'long' else rng.randint(1, 4)}")
        continue
    i = rng.randint(max(0, len(keys) - 3), len(keys) - 1)
    if x < 0.2:
        rows.append(f"say {rng.choice(['en', 'hi', 'code'])}")
    elif x < 0.32:
        rows.append(f"again {i + 1}")
    else:
        good = keys[i][at[i]] if at[i] < len(keys[i]) else "a"
        letter = good if rng.random() < 0.7 else rng.choice("abcd")
        at[i] += 1
        rows.append(f"{'all' if rng.random() < 0.15 else 'try'} {i + 1} {letter}")
if not keys:
    rows.append("quiz ab 1")
    keys.append("ab")
rows.append(f"again {rng.randint(1, len(keys))}")
print(len(rows))
print("\n".join(rows))
