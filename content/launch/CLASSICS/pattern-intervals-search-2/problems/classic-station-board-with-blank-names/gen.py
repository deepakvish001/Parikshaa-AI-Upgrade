import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
import string
letters = "ab" if n <= 14 else string.ascii_lowercase
longest = 3 if n <= 14 else 8
def word():
    return "".join(rng.choice(letters) for _ in range(rng.randint(1, longest)))
if kind == "dense":
    real = list(range(n))
elif kind == "blank":
    real = []
elif kind == "first":
    real = [0]
elif kind == "last":
    real = [n - 1]
elif kind == "ends":
    real = sorted({0, n - 1})
elif kind == "head":
    real = list(range(max(1, n // 5)))
elif kind == "tail":
    real = list(range(n - max(1, n // 5), n))
elif kind == "sparse":
    real = sorted(rng.sample(range(n), max(1, n // 10)))
else:
    real = sorted(rng.sample(range(n), rng.randint(0, n)))
found = set()
while len(found) < len(real):
    found.add(word())
words = sorted(found)
board = ["-"] * n
for i, w in zip(real, words):
    board[i] = w
asked = []
for _ in range(q):
    if words and (rng.random() < 0.7 or kind in ("first", "last")):
        asked.append(rng.choice(words))
    else:
        asked.append(word())
print(n, q)
print(*board)
print(*asked)
