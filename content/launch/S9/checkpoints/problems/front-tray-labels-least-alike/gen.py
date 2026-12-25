import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, size = A[1], A[2], A[3]
def word(letters, length):
    return "".join(rng.choice(letters) for _ in range(length))
if kind == "same":
    s = word("abcdefgh", size)
    w = [s] * n
elif kind == "chain":
    w = ["a" * rng.randint(1, size) for _ in range(n)]
elif kind == "heavy":
    stem = word("ab", size - 1)
    w = [stem + rng.choice("ab") if i < n - n // 4 else word("cdefgh", size) for i in range(n)]
elif kind == "groups":
    stems = [word("abc", size) for _ in range(3)]
    w = [rng.choice(stems)[:rng.randint(1, size)] + word("xyz", 1) for _ in range(n)]
elif kind == "long":
    stem = "q" * (200000 // n - 3)
    w = [stem + word("abcdefghijklmnopqrstuvwxyz", 3) for _ in range(n)]
else:
    w = [word("abcdefghijklmnopqrstuvwxyz"[:size], rng.randint(1, A[4])) for _ in range(n)]
rng.shuffle(w)
print(n)
print("\n".join(w))
