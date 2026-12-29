import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, lines, servers, n, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
names = [f"p{i}" for i in range(1, servers + 1)]
rng.shuffle(names)
print(lines + 1)
print(n, m, *names)
sick = {name: False for name in names}
all_sick = 0
for _ in range(lines):
    if kind == "dark" and rng.random() < 0.03:
        all_sick = 1 - all_sick
        sick = {name: bool(all_sick) for name in names}
    if rng.random() < 0.4:
        print("pass")
        continue
    name = rng.choice(names)
    if rng.random() < 0.08:
        sick[name] = not sick[name]
    wrong = 0.3 if kind == "mixed" else 0.08
    bad = sick[name] != (rng.random() < wrong)
    print("bad" if bad else "good", name)
