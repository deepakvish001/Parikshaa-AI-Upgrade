import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"


def word(chars, low, high):
    return "".join(rng.choice(chars) for _ in range(rng.randint(low, high)))


if kind == "two":
    signs = [word("AB", 1, 4) for _ in range(n)]
elif kind == "three":
    signs = [word("A1B", 1, 5) for _ in range(n)]
elif kind == "same":
    signs = [rng.choice(["AB", "BA", "A", "B", "AA"]) for _ in range(n)]
elif kind == "long":
    signs = [word("A9", 7, 8) for _ in range(n)]
elif kind == "halves":
    signs = [rng.choice(["AI101", "AI102"]) for _ in range(n)]
elif kind == "wide":
    signs = [word(letters, 6, 8) for _ in range(n)]
elif kind == "near":
    base = [word(letters, 8, 8) for _ in range(max(1, n // 40))]
    signs = []
    for _ in range(n):
        s = list(rng.choice(base))
        t = rng.randint(0, 2)
        i = rng.randint(0, 6)
        if t == 0:
            s[i] = rng.choice(letters)
        elif t == 1:
            s[i], s[i + 1] = s[i + 1], s[i]
        else:
            del s[i]
        signs.append("".join(s))
else:
    signs = [word("ABC12", 1, 8) for _ in range(n)]
print(n)
for s in signs:
    print(s)
