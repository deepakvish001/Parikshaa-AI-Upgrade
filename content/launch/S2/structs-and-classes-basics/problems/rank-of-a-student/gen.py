# Args: seed n q lo hi [mode]. Prints one test: n students with marks in lo..hi, then q queries.
# About 80% of the queries are roll numbers in the list, the rest are missing (unless the mode says otherwise).
# Modes: random (default), ties (marks from 3 values), same (everyone has the same marks),
#        missing (every query is missing), found (every query is in the list),
#        repeat (a few roll numbers asked again and again), small (roll numbers 1..n, misses just outside),
#        long (every name has 20 letters), bottom (one student has the lowest marks alone and every
#        query asks for that student, so the answer is rank n).
import random
import string
import sys

POOL = ["Aman", "Bina", "Chetan", "Disha", "Ekta", "Farhan", "Gauri", "Hemant", "Ira", "Jatin", "Kavya", "Lalit",
        "Mansi", "Nikhil", "Ojasvi", "Pankaj", "Rashmi", "Sachin", "Tanu", "Ujjwal", "Vaishali", "Yogesh", "Zeenat",
        "Akash", "Bhoomi", "Chhavi", "Devansh", "Isha", "Kunal", "Naveen"]

args = sys.stdin.readline().split()
seed, n, q, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def name():
    if mode == "long":
        return "".join(rng.choice(string.ascii_letters) for _ in range(20))
    if rng.random() < 0.7:
        return rng.choice(POOL)
    k = rng.randint(1, 20)
    return rng.choice(string.ascii_uppercase) + "".join(rng.choice(string.ascii_lowercase) for _ in range(k - 1))


if mode == "small":
    rolls = list(range(1, n + 1))
    rng.shuffle(rolls)
else:
    rolls = rng.sample(range(1, 10**9 + 1), n)
have = set(rolls)
if mode == "ties":
    vals = [rng.randint(lo, hi) for _ in range(3)]
    marks = [rng.choice(vals) for _ in range(n)]
elif mode == "same":
    v = rng.randint(lo, hi)
    marks = [v] * n
elif mode == "bottom":
    marks = [rng.randint(lo + 1, hi) for _ in range(n)]
    marks[n // 2] = lo
else:
    marks = [rng.randint(lo, hi) for _ in range(n)]


def miss():
    if mode == "small":
        return rng.choice([n + 1, n + 2, 10**9]) if n + 2 <= 10**9 else 10**9
    while True:
        x = rng.randint(1, 10**9)
        if x not in have:
            return x


pool = rng.sample(rolls, min(3, n)) if mode == "repeat" else [rolls[n // 2]] if mode == "bottom" else rolls
queries = []
for _ in range(q):
    p = 0.0 if mode == "missing" else 1.0 if mode in ("found", "bottom") else 0.8
    queries.append(rng.choice(pool) if rng.random() < p else miss())
lines = [str(n)] + [f"{r} {name()} {m}" for r, m in zip(rolls, marks)] + [str(q)] + [str(x) for x in queries]
print("\n".join(lines))
