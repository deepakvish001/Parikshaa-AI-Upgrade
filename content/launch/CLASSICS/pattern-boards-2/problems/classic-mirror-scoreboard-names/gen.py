import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "random":
    cards = [rng.choice("abc") for _ in range(n)]
elif kind == "pairs":
    cards = [rng.choice(letters) for _ in range(n // 2)] * 2
    if n % 2:
        cards.append(rng.choice(letters))
elif kind == "distinct":
    cards = rng.sample(letters, n // 2) * 2
    if n % 2:
        cards.append(rng.choice(letters))
elif kind == "same":
    cards = [rng.choice(letters)] * n
elif kind == "broken":
    cards = rng.sample(letters, n // 2) * 2
    cards[0] = rng.choice([c for c in letters if c not in cards])
    if n % 2:
        cards.append(rng.choice(letters))
elif kind == "two":
    k = rng.randrange(0, n // 2 + 1)
    cards = ["a", "a"] * k + ["b", "b"] * (n // 2 - k) + ["c"] * (n % 2)
else:
    cards = [rng.choice(letters) for _ in range(n)]
rng.shuffle(cards)
print("".join(cards))
