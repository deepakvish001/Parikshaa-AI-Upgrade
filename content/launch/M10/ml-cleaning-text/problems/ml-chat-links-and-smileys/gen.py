import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
POINTS = ["1F602", "1F44D", "1F469", "1F467", "2764", "1F680", "1F9D1", "270B", "1F64F", "1F300", "1F6FF", "1F9FF", "2600", "27BF"]
TONES = ["1F3FB", "1F3FD", "1F3FF"]
WORDS = ["kal", "Notes", "bhejo", "ok", "sir", "http:", "www", "wwwx.", "test", "5:30", "haan", "a/b", "https:/x"]


def b(x):
    return ["{" + x + "}"]


def unit():
    out = b(rng.choice(POINTS))
    for _ in range(rng.choice([0, 0, 1, 1, 2])):
        out += b(rng.choice(TONES + ["FE0F"]))
    return out


def smiley():
    out = unit()
    while rng.random() < (0.7 if kind == "joined" else 0.3):
        out += b("200D") + unit()
    return out


def link():
    head = rng.choice(["http://", "https://", "www.", "WWW.", "Https://", "HTTP://"])
    out = list(head)
    for _ in range(rng.randint(0, 3)):
        out += rng.choice([list("notes.in/a"), list("x?q=1"), list("ab"), smiley(), list("!,"), list("www.")])
    for _ in range(rng.choice([0, 0, 1, 2, 3])):
        out.append(rng.choice(".,!?"))
    return out


out = [str(t)]
for _ in range(t):
    size = n if kind == "full" else rng.randint(1, n)
    row = []
    while len(row) < size:
        r = rng.random()
        if kind == "loose" and r < 0.6:
            row += b(rng.choice(["200D", "FE0F", "1F3FD", "1F602", "200D", "2764"]))
        elif r < (0.15 if kind == "joined" else 0.35):
            row += link()
        elif r < 0.75:
            row += smiley()
        else:
            row += list(rng.choice(WORDS))
        if rng.random() < 0.5 and row[-1] != " ":
            row.append(" ")
    row = row[:size]
    while row and row[-1] == " ":
        row.pop()
    out.append("".join(row) or "a")
print("\n".join(out))
