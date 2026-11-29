# Args: seed n lo hi [mode]. Prints one test: n players, runs in lo..hi.
# Modes: random (default), tie (both totals equal: every runs value appears once in A and once in B),
#        losertop (the top scorer of the whole match plays for the losing team),
#        toptie (the top runs of the winning team are shared by two or more of its players),
#        onlya (every player is in team A), long (every name has 20 letters).
import random
import string
import sys

POOL = ["Kabir", "Rohit", "Dev", "Sameer", "Arnav", "Ishan", "Yuvraj", "Shreyas", "Manav", "Tilak", "Rinku",
        "Pooja", "Smriti", "Harman", "Jemi", "Richa", "Deepti", "Renuka", "Shafali", "Sneh", "Ankit", "Faiz",
        "Gaurav", "Hardik", "Irfan", "Jaspreet", "Kuldeep", "Lokesh", "Mohit", "Nitin", "Om", "Parth", "Rahul"]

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


rows = []
if mode == "tie":
    for _ in range(n // 2):
        v = rng.randint(lo, hi)
        rows.append(["A", v])
        rows.append(["B", v])
    if n % 2:
        rows.append([rng.choice("AB"), 0])
    rng.shuffle(rows)
elif mode == "losertop":
    k = max(1, n // 10)
    for _ in range(n - k):
        rows.append(["A", rng.randint(max(lo, hi // 2), hi - 1)])
    rows.append(["B", hi])
    for _ in range(k - 1):
        rows.append(["B", rng.randint(lo, max(lo, hi // 10))])
    rng.shuffle(rows)
    if rng.random() < 0.5:
        for r in rows:
            r[0] = "B" if r[0] == "A" else "A"
else:
    for _ in range(n):
        rows.append(["A" if mode == "onlya" else rng.choice("AB"), rng.randint(lo, hi)])
    if mode == "toptie":
        sa = sum(r[1] for r in rows if r[0] == "A")
        sb = sum(r[1] for r in rows if r[0] == "B")
        win = "A" if sa >= sb else "B"
        idx = [i for i, r in enumerate(rows) if r[0] == win]
        if len(idx) >= 2:
            top = max(rows[i][1] for i in idx)
            for i in rng.sample(idx, min(len(idx), max(2, len(idx) // 20))):
                rows[i][1] = top
lines = [str(n)]
for t, v in rows:
    lines.append(name() + " " + t + " " + str(v))
print("\n".join(lines))
