import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["country", "state", "city", "pin", "bus", "meal", "room", "guide", "notes", "phone", "seat", "size"]
words = ["yes", "goa", "no"] if kind != "large" else ["yes", "goa", "no", "veg", "ac"]
most = 12 if kind == "large" else rng.randint(4, 7)
rows = []
forms = [[], []]
rules = [0, 0]
k = 0
while len(rows) < q - 1:
    x = rng.random()
    f = forms[k]
    if len(f) < 3 or (len(f) < most and x < 0.12):
        name = pool[len(f)] if rng.random() < 0.9 or not f else rng.choice(f)
        rows.append(f"field {name}")
        if name not in f:
            f.append(name)
    elif x < 0.3 and rules[k] < (40 if kind == "large" else 9):
        i = rng.randrange(1, len(f))
        t, s = f[i], f[rng.randrange(i) if kind != "chain" else i - 1]
        if rng.random() < 0.1:
            t, s = s, t
        elif rng.random() < 0.05:
            s = "nothing"
        r = rng.choice(["is", "not", "filled", "filled"])
        rows.append(f"{r} {t} {s}" + ("" if r == "filled" else f" {rng.choice(words)}"))
        rules[k] += 1
    elif x < 0.7:
        i = min(rng.randrange(len(f)), rng.randrange(len(f)))
        rows.append(f"set {f[i]} {rng.choice(words)}")
    elif x < 0.76:
        rows.append(f"clear {rng.choice(f)}")
    elif x < 0.8:
        k = 1 - k
        rows.append(f"form {k + 1}")
    elif x < 0.86:
        rows.append(rng.choice(["probe_set yes", "probe_set no", "probe_clear", "probe_on", "probe_off"]))
    else:
        rows.append("show")
rows.append("show")
print(q)
print("\n".join(rows))
