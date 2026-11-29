# Args: seed n lo hi [mode]. Prints one test: n students, marks in lo..hi.
# Modes: random (default), ties (marks from a few values, so the top is shared),
#        lastbest (the last student is the only topper), firstbest (the first student is the only topper),
#        tietop (the top marks are shared by a few students, none of them first or last),
#        same (every student has the same marks), long (every name has 20 letters).
import random
import string
import sys

POOL = ["Aarav", "Ishaan", "Meher", "Tanvi", "Rohan", "Zoya", "Kabir", "Anaya", "Vihaan", "Diya", "Arjun",
        "Sara", "Neel", "Pihu", "Yash", "Riya", "Dhruv", "Kiara", "Om", "Myra", "Aditi", "Farhan", "Gauri",
        "Harsh", "Jiya", "Kunal", "Lavanya", "Manav", "Nidhi", "Pranav", "Simran", "Tejas", "Uma", "Varun",
        "Bhavya", "Chirag", "Esha", "Gurpreet", "Hina", "Ved"]

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def name():
    if mode == "long":
        return "".join(rng.choice(string.ascii_letters) for _ in range(20))
    if rng.random() < 0.7:
        return rng.choice(POOL)
    k = rng.randint(1, 20)
    return rng.choice(string.ascii_uppercase) + "".join(rng.choice(string.ascii_lowercase) for _ in range(k - 1))


if mode == "ties":
    vals = [rng.randint(lo, hi) for _ in range(3)]
    marks = [rng.choice(vals) for _ in range(n)]
elif mode == "same":
    v = rng.randint(lo, hi)
    marks = [v] * n
elif mode == "lastbest":
    marks = [rng.randint(lo, hi - 1) for _ in range(n)]
    marks[-1] = hi
elif mode == "firstbest":
    marks = [rng.randint(lo, hi - 1) for _ in range(n)]
    marks[0] = hi
elif mode == "tietop":
    marks = [rng.randint(lo, hi - 1) for _ in range(n)]
    for _ in range(max(2, n // 50)):
        marks[rng.randint(1, n - 2)] = hi
else:
    marks = [rng.randint(lo, hi) for _ in range(n)]
lines = [str(n)]
for m in marks:
    lines.append(name() + " " + str(m))
print("\n".join(lines))
