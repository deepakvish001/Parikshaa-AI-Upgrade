# Args: seed n p lo hi [mode]. Prints one test: n students with marks in lo..hi and pass mark p.
# Modes: random (default), nonepass (every mark is below p; needs p > lo), allpass (every mark is at least p),
#        atmark (about half the students have exactly p), long (every name has 20 letters).
import random
import string
import sys

POOL = ["Aman", "Bhumi", "Chetan", "Divya", "Ekta", "Farid", "Ganesh", "Heena", "Irfan", "Jaya", "Kartik",
        "Lata", "Mukesh", "Naveen", "Ojas", "Pooja", "Qadir", "Rekha", "Sahil", "Trisha", "Uday", "Vani",
        "Wahid", "Yogita", "Zaheer", "Anjali", "Bharat", "Chitra", "Deepak", "Esha", "Gopal", "Harini",
        "Ishita", "Jatin", "Komal", "Laksh", "Mansi", "Nikhil", "Payal", "Rahul"]

args = sys.stdin.readline().split()
seed, n, p, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def name():
    if mode == "long":
        return "".join(rng.choice(string.ascii_letters) for _ in range(20))
    if rng.random() < 0.7:
        return rng.choice(POOL)
    k = rng.randint(1, 20)
    return rng.choice(string.ascii_uppercase) + "".join(rng.choice(string.ascii_lowercase) for _ in range(k - 1))


if mode == "nonepass":
    marks = [rng.randint(lo, min(hi, p - 1)) for _ in range(n)]
elif mode == "allpass":
    marks = [rng.randint(max(lo, p), hi) for _ in range(n)]
elif mode == "atmark":
    marks = [p if rng.random() < 0.5 else rng.randint(lo, hi) for _ in range(n)]
else:
    marks = [rng.randint(lo, hi) for _ in range(n)]
lines = [f"{n} {p}"]
for m in marks:
    lines.append(name() + " " + str(m))
print("\n".join(lines))
