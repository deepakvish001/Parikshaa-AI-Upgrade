import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
ALL = "!#$%&'()*+,-./:;<=>?@[]^_`{|}~\\"
WORDS = ["Kal", "MILTE", "hain", "theek", "Chai", "laao", "BUS", "didi's", "ghar", "7", "baje", "AAJ", "nahi", "x", "Paani"]
out = [str(t)]
for _ in range(t):
    marks = "".join(rng.sample(list(ALL), rng.randint(0, 20)))
    if kind == "few":
        marks = "".join(rng.sample(list(",.?!'-"), rng.randint(0, 4)))
    size = n if kind == "full" else rng.randint(0, n)
    text = ""
    while len(text) < size:
        if kind == "noise":
            text += rng.choice(ALL + "     aZbYcX09")
        else:
            text += rng.choice(WORDS)
            r = rng.random()
            if r < 0.4:
                text += " " * rng.randint(1, 5)
            elif r < 0.8:
                text += rng.choice(marks or ".") * rng.randint(1, 3) + " " * rng.randint(0, 2)
            else:
                text += rng.choice("'-.,") + rng.choice(["", " "])
    if kind == "blank":
        text = "".join(rng.choice(marks + " ") for _ in range(size))
    out += ['"' + marks + '"', '"' + text[:size] + '"']
print("\n".join(out))
