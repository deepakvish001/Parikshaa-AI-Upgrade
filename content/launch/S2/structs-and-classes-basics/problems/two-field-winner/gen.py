# Args: seed n plo phi tlo thi [mode]. Prints one test: n runners, points in plo..phi, time in tlo..thi.
# Modes: random (default), samepoints (every runner has the same points),
#        fulltie (only a few different (points, time) pairs, so full ties happen),
#        toppack (the top points are shared by many runners with different times),
#        lastbest (the last runner is the only winner), long (every name has 20 letters).
import random
import string
import sys

POOL = ["Ritu", "Sahil", "Tanya", "Uday", "Vani", "Wasim", "Yamini", "Zara", "Aditya", "Bhavna", "Chetan",
        "Dolly", "Eklavya", "Fatima", "Girish", "Heena", "Imran", "Jyoti", "Kartik", "Lakshmi", "Mihir",
        "Nandini", "Ojas", "Prachi", "Qadir", "Rekha", "Sunil", "Tara", "Umesh", "Vidya"]

args = sys.stdin.readline().split()
seed, n, plo, phi, tlo, thi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)


def name():
    if mode == "long":
        return "".join(rng.choice(string.ascii_letters) for _ in range(20))
    if rng.random() < 0.7:
        return rng.choice(POOL)
    k = rng.randint(1, 20)
    return rng.choice(string.ascii_uppercase) + "".join(rng.choice(string.ascii_lowercase) for _ in range(k - 1))


rows = []
if mode == "samepoints":
    p = rng.randint(plo, phi)
    rows = [[p, rng.randint(tlo, thi)] for _ in range(n)]
elif mode == "fulltie":
    pairs = [[rng.randint(plo, phi), rng.randint(tlo, thi)] for _ in range(3)]
    rows = [list(rng.choice(pairs)) for _ in range(n)]
elif mode == "toppack":
    rows = [[rng.randint(plo, phi - 1), rng.randint(tlo, thi)] for _ in range(n)]
    for i in rng.sample(range(n), max(2, n // 5)):
        rows[i] = [phi, rng.randint(tlo, thi)]
elif mode == "lastbest":
    rows = [[rng.randint(plo, phi), rng.randint(tlo + 1, thi)] for _ in range(n)]
    rows[-1] = [phi, tlo]
else:
    rows = [[rng.randint(plo, phi), rng.randint(tlo, thi)] for _ in range(n)]
lines = [str(n)]
for p, t in rows:
    lines.append(name() + " " + str(p) + " " + str(t))
print("\n".join(lines))
