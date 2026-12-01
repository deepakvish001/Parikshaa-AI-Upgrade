# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), equal (every mark the same, so the answer is NONE),
#        onavg (the total is a multiple of n and some students sit exactly on the average),
#        extreme (every mark is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
FIRST = ["Aarav", "Riya", "Kabir", "Meera", "Dev", "Anu", "Ishaan", "Joya", "Kiran", "Leela", "Neel", "Pari",
         "Rohan", "Sana", "Tara", "Uday", "Vani", "Yash", "Zoya", "Om", "Gita", "Harsh", "Esha", "Farhan"]


def name():
    if rng.random() < 0.5:
        return rng.choice(FIRST)
    k = rng.randint(1, 10)
    return rng.choice("ABCDEFGHIJKLMNOPRSTUVY") + "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(k - 1))


if mode == "equal":
    v = rng.randint(lo, hi)
    marks = [v] * n
elif mode == "extreme":
    marks = [rng.choice([lo, hi]) for _ in range(n)]
else:
    marks = [rng.randint(lo, hi) for _ in range(n)]
if mode == "onavg" and n >= 2:
    avg = rng.randint(lo, hi)
    k = rng.randint(1, max(1, n // 3))
    for i in range(k):
        marks[i] = avg
    rest = [i for i in range(k, n)]
    # make the other marks add up to avg * len(rest) by pairing +d and -d around avg
    for j in range(0, len(rest) - 1, 2):
        d = rng.randint(0, min(hi - avg, avg - lo))
        marks[rest[j]] = avg + d
        marks[rest[j + 1]] = avg - d
    if len(rest) % 2 == 1:
        marks[rest[-1]] = avg
    rng.shuffle(marks)
lines = [str(n)] + [f"{name()} {v}" for v in marks]
print("\n".join(lines))
