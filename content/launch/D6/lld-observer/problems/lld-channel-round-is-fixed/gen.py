import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
actors = ["asha", "bittu", "chinu", "dev", "esha"][: 3 if kind == "few" else 5]
onces = ["o1", "o2", "o3"][: 1 if kind == "few" else 3]
everyone = actors + onces
rows = ["actor " + n for n in actors]
rows += [f"once {n} {rng.choice(actors)}" for n in onces]
rows += ["join " + n for n in rng.sample(everyone, len(everyone) - 1)]
messages = ["red", "blue", "green"]
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.4:
        verb = rng.choice(["join", "leave", "leave", "say"])
        word = rng.choice(messages if verb == "say" else everyone)
        rows.append(f"act {rng.choice(actors)} {rng.choice(messages)} {verb} {word}")
    elif x < 0.62:
        rows.append("join " + rng.choice(everyone))
    elif x < 0.67:
        rows.append("leave " + rng.choice(everyone))
    elif x < 0.95:
        rows.append("say " + rng.choice(messages))
    else:
        rows.append("size")
rows = rows[:q - 1] + ["size"]
print(q)
print("\n".join(rows))
