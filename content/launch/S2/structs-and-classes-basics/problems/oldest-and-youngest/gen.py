# Args: seed n lo hi [mode]. Prints one test: n people with ages in lo..hi.
# Modes: random (default), ties (ages from a few values, so the oldest and the youngest are shared),
#        asc (ages never go down), desc (ages never go up), same (everyone has one age),
#        long (every name has 20 letters).
import random
import string
import sys

POOL = ["Dadaji", "Dadiji", "Nanaji", "Naniji", "Papa", "Mummy", "Chacha", "Chachi", "Bua", "Fufa", "Mama",
        "Mami", "Mausi", "Riya", "Chotu", "Pinky", "Bunty", "Golu", "Meena", "Suresh", "Kavita", "Lalit",
        "Mohan", "Pihu", "Raghav", "Sunita", "Tara", "Umesh", "Vimla", "Wasim", "Yash", "Zara", "Amit",
        "Bela", "Chirag", "Dev", "Esha", "Faiz", "Gita", "Hari"]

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
    ages = [rng.choice(vals) for _ in range(n)]
elif mode == "same":
    v = rng.randint(lo, hi)
    ages = [v] * n
elif mode == "asc":
    ages = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "desc":
    ages = sorted((rng.randint(lo, hi) for _ in range(n)), reverse=True)
else:
    ages = [rng.randint(lo, hi) for _ in range(n)]
lines = [str(n)]
for a in ages:
    lines.append(name() + " " + str(a))
print("\n".join(lines))
