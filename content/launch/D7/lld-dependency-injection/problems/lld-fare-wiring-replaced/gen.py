import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["all", "day", "luggage", "meter", "night", "road", "toll", "wait"]
if kind == "few":
    names = ["all", "day", "meter", "toll"]
have = {"main": set()}
rows = []
wraps = 0
for name in reversed(names):
    later = [x for x in names if x > name]
    if len(later) < 2:
        rows.append(f"rate main {name} {rng.randint(1, 12)}")
    else:
        k = rng.randint(2, min(3, len(later)))
        rows.append(" ".join(["sum main", name, str(k)] + rng.sample(later, k)))
    have["main"].add(name)
while len(rows) < q - 1:
    x = rng.random()
    w = rng.choice(sorted(have))
    name = rng.choice(names)
    big = kind == "large"
    if x < 0.3 and wraps < 200:
        wraps += 1
        rows.append(f"{rng.choice(['plus', 'cap'])} {w} {name} {rng.randint(1, 1000 if big else 60)}")
    elif x < 0.4:
        w2 = rng.choice(["main", "t1", "t2", "t3"] if rng.random() < 0.15 else ["t1", "t2", "t3"])
        have[w2] = set(names)
        rows.append(f"fake {w} {w2} {name} {rng.randint(1, 1000 if big else 40)}")
    elif x < 0.47:
        rows.append(f"rate {w} {name} {rng.randint(1, 1000 if big else 12)}")
    elif x < 0.52 and name < names[-1]:
        later = [y for y in names if y > name]
        k = rng.randint(1, min(3, len(later)))
        rows.append(" ".join(["sum", w, name, str(k)] + rng.sample(later, k)))
    else:
        rows.append(f"ask {w} {name if rng.random() < 0.4 else names[0]} {rng.randint(1, 100 if big else 9)}")
rows.append(f"ask main {names[0]} 3")
print(q)
print("\n".join(rows))
