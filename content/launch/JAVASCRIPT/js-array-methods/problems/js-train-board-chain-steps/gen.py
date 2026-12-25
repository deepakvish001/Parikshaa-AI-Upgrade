import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
out = [str(n)]
for i in range(n):
    name = "t" + "".join(rng.choice("abcde") for _ in range(2)) + str(i)
    if kind == "ties":
        platform, delay = rng.choice([1, 2]), rng.choice([0, 9, 10])
    else:
        platform, delay = rng.randint(1, 20), rng.choice([0, 5, 9, 10, 100, rng.randint(0, 500)])
    out.append(f"{name} {platform} {delay}")
cmds = []
count = 1
for i in range(q):
    weights = {"late": 2, "half": 2, "add": 2, "sort": 2, "first": 2, "show": 3}
    if kind in weights:
        weights[kind] = 9
    if kind == "show":
        weights["show"] = 25
    op = rng.choices(list(weights), list(weights.values()))[0]
    if i == q - 1:
        op = "show"
    p = rng.randrange(count)
    if kind in ("show", "ties") and rng.random() < 0.6:
        p = rng.randrange(min(count, 3))
    if op == "show":
        cmds.append(f"show {p}")
        continue
    if op == "late":
        arg = rng.choice([0, 5, 10, 11, rng.randint(0, 100), 500])
    elif op == "half":
        arg = rng.randint(0, 1)
    elif op == "add":
        arg = rng.choice([0, 1, 10, rng.randint(0, 500)])
    elif op == "sort":
        arg = rng.choice(["platform", "delay"])
    else:
        arg = rng.choice([0, 1, 2, n // 2, 100])
    cmds.append(f"{op} {p} {arg}")
    count += 1
print("\n".join(out + [str(q)] + cmds))
