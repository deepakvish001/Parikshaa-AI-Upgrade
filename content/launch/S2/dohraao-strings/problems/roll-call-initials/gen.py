# Args: seed n [mode]. Prints one test: n names of 2 or 3 words.
# Modes: random (default: 2 or 3 words, mixed case), two (all 2 words), three (all 3 words),
#        lower (all small letters), upper (all capitals), tiny (one-letter words), long (15-letter words).
import random
import sys

args = sys.stdin.readline().split()
seed, n = map(int, args[:2])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
first = ["Rohan", "Priya", "Amit", "Sneha", "Arjun", "Kavya", "Imran", "Neha", "Vikram", "Lakshmi", "Farhan",
         "Divya", "Suresh", "Ananya", "Gurpreet", "Meera", "Karthik", "Zoya", "Harsh", "Pooja"]
middle = ["Kumar", "Raj", "Devi", "Lal", "Prasad", "Mohan", "Bai", "Chand", "Nath", "Rani", "Singh", "Ali"]
last = ["Sharma", "Nair", "Verma", "Iyer", "Khan", "Reddy", "Das", "Patel", "Gupta", "Joshi", "Menon",
        "Banerjee", "Chatterjee", "Kulkarni", "Fernandes", "Mukhopadhyay", "Bhattacharya"]
letters = "abcdefghijklmnopqrstuvwxyz"


def case(w):
    if mode == "lower":
        return w.lower()
    if mode == "upper":
        return w.upper()
    r = rng.random()
    if r < 0.4:
        return w
    if r < 0.6:
        return w.lower()
    if r < 0.8:
        return w.upper()
    return "".join(c.upper() if rng.random() < 0.5 else c.lower() for c in w)


def pick(pool):
    if mode == "tiny":
        return rng.choice(letters)
    if mode == "long":
        return "".join(rng.choice(letters) for _ in range(15))
    return rng.choice(pool)[:15]


lines = [str(n)]
for _ in range(n):
    k = 2 if mode == "two" else 3 if mode == "three" else rng.choice([2, 3])
    words = [pick(first)] + ([pick(middle)] if k == 3 else []) + [pick(last)]
    lines.append(" ".join(case(w) for w in words))
print("\n".join(lines))
