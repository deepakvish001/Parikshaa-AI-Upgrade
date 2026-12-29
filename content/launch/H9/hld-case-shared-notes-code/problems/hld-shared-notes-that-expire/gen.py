import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, names, texts, kind = A[0], A[1], A[2], A[3], A[4]
words = []
while len(words) < texts:
    w = "".join(rng.choice("abcdehlnoprst") for _ in range(rng.choice([1, 2, 3, 5, 8, 30])))
    if w not in words or len(words) > 5:
        words.append(w)
lives = {"short": [1, 2, 3, 5, 9], "keep": [2, 4, 8, 15], "long": [20, 400, 5000, 10**6], "views": [6, 30, 80]}[kind]
odds = {"short": (35, 65, 75), "keep": (28, 50, 78), "long": (45, 75, 85), "views": (30, 82, 86)}[kind]
out, now = [], 0
while len(out) < n:
    now += rng.choice([0, 0, 1, 1, 2] if kind != "long" else [0, 1, 5, 20])
    p, name = rng.randrange(100), f"n{rng.randint(1, names)}"
    if p < odds[0]:
        views = rng.choice([0, 1, 2, 3] if kind != "long" else [0, 0, 1, 5])
        out.append(f"add {now} {name} {rng.choice(words)} {rng.choice(lives)} {views}")
    elif p < odds[1]:
        out.append(f"open {now} {name}")
    elif p < odds[2]:
        out.append(f"keep {now} {name} {rng.choice(lives)}")
    else:
        out.append(f"sweep {now}")
print(len(out))
print("\n".join(out))
