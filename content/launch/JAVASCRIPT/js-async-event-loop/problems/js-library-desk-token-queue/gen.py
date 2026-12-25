import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
m = A[2]
s = A[3]
tasks = []
used = [False] * (m + 1)
roots = list(range(1, m + 1))
steps = [[] for _ in range(m + 1)]
nested = {"nest": 0.6, "mix": 0.25, "deep": 1.0}.get(kind, 0.1)
for j in range(2, m + 1):
    if rng.random() < nested:
        p = j - 1 if kind == "deep" else rng.randint(1, j - 1)
        if len(steps[p]) < 5:
            steps[p].append(f"a{j}")
            roots.remove(j)
pool = {"sync": ["m", "t"], "wait": ["w", "w", "m", "t"]}.get(kind, ["m", "t", "w"])
for i in range(1, m + 1):
    for _ in range(rng.randint(0, 3)):
        steps[i].insert(rng.randint(0, len(steps[i])), rng.choice(pool))
    if rng.random() < (0.8 if kind == "fails" else 0.15):
        steps[i].append("f")
    p = {"urgent": 1.0, "normal": 0.0, "two": 0.5}.get(kind, 0.35)
    urgent = 1 if rng.random() < p else 0
    tasks.append(f"{urgent} {' '.join(steps[i]) or '-'}")
script = []
for j in roots:
    later = kind == "later" or rng.random() < 0.3
    script.append(f"{'later' if later and kind != 'burst' else 'add'} {j}")
rng.shuffle(script)
while len(script) < s:
    word = rng.choice(["log", "micro", "timer"])
    script.insert(rng.randint(0, len(script)), f"{word} {word[0]}{rng.randint(1, 99)}")
print(f"{m} {len(script)}")
print("\n".join(tasks))
print("\n".join(script))
