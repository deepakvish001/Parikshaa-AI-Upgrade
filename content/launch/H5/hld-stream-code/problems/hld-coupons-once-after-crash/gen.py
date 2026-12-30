import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, students, desks, kind = A[0], A[1], A[2], A[3], A[4]
names = ["asha", "bilal", "chitra", "devi", "esha", "farhan", "gita", "hari"][:students]
if students > 8:
    names = [f"s{i}" for i in range(students)]
sent = {f"d{i + 1}": [] for i in range(desks)}
out, waiting = [], 0
while len(out) < n - 2:
    r = rng.random()
    if r < (0.93 if kind == "long" else 0.7):
        d = rng.choice(list(sent))
        if sent[d] and rng.random() < 0.25:
            old = sent[d][-1] if rng.random() < 0.7 else rng.choice(sent[d])
            out.append(old)
        else:
            if rng.random() < 0.4:
                text = f"add {rng.choice(names)} {rng.randint(1, 9)}"
            else:
                a, b = rng.sample(names, 2)
                text = f"give {a} {b} {rng.randint(1, 9)}"
            sent[d].append(f"msg {d} {len(sent[d]) + 1} {text}")
            out.append(sent[d][-1])
        waiting += 1
    elif r < 0.97 or kind == "long":
        span = max(2, waiting * 2)
        words = {rng.choice("bbaaar") + str(rng.randint(1, span)) for _ in range(rng.randint(0, min(20, 1 + waiting)))}
        out.append(" ".join(["work"] + sorted(words)))
        waiting = 0
        if rng.random() < 0.6:
            out.append("show")
    else:
        out.append("show")
out = out[:n - 2] + ["work a1 a2 b4", "show"]
print(len(out))
print("\n".join(out))
