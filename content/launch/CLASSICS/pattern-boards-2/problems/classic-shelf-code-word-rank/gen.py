import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "same":
    word = [rng.choice(letters)] * n
elif kind == "two":
    word = [rng.choice("ab") for _ in range(n)]
elif kind == "few":
    word = [rng.choice("abc") for _ in range(n)]
elif kind == "sorted":
    word = sorted(rng.choice(letters) for _ in range(n))
elif kind == "reversed":
    word = sorted((rng.choice(letters) for _ in range(n)), reverse=True)
elif kind == "distinct":
    word = rng.sample(letters, min(n, 26))
elif kind == "bigfirst":
    word = ["z"] + [rng.choice(letters) for _ in range(n - 1)]
elif kind == "blocks":
    word = [letters[25 - i * 26 // n] for i in range(n)]
else:
    word = [rng.choice(letters) for _ in range(n)]
print("".join(word))
