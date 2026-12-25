import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
pool = ["a", "b", "day", "chief", "city", "stall", "drum", "lamp", "x", "constructor"]
if kind == "big":
    pool = pool + [p + q for p in "abcdefgh" for q in "abcde"]
m = 0 if kind == "none" else (rng.randint(30, 50) if kind == "big" else rng.randint(1, 5))
names = rng.sample(pool, min(m, len(pool)))
def words():
    bits = ["Ravi", "Meena", "Pune", "7pm", "$5", "$&", "$$", "$1", "drum"] 
    if kind in ("nest", "mix", "big"):
        bits += ["{a}", "{day}", "{chief}", "{" + rng.choice(pool) + "}"]
    if kind == "dollar":
        bits = ["$&", "$$", "$'", "$`", "$1", "Rs$", "$<x>"]
    return " ".join(rng.choice(bits) for _ in range(rng.randint(1, 3)))
print(len(names))
for n in names:
    print(n, words())
t = 200 if kind == "big" else rng.randint(1, 5)
print(t)
for _ in range(t):
    parts = []
    for _ in range(rng.randint(1, 16 if kind == "big" else 5)):
        r = rng.random()
        if r < 0.6:
            key = rng.choice(names) if names and rng.random() < 0.7 else rng.choice(pool[:10])
            parts.append("{" + key + "}")
        elif r < 0.75:
            parts.append(rng.choice(["{ day }", "{Day}", "{}", "{a", "b}", "{{a}}", "$", "{a1}"]))
        else:
            parts.append(rng.choice(["Welcome", "to", "Utsav", "-", "!", "by"]))
    text = parts[0]
    for p in parts[1:]:
        text += rng.choice([" ", "", " "]) + p
    print(text[:200].strip())
