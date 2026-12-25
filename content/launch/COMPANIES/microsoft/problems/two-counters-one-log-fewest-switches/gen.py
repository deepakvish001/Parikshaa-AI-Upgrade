import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind = A[1], A[2]
def word(k, letters):
    return "".join(rng.choice(letters) for _ in range(k))
n = size if kind in ("same", "tail", "blocks") else rng.randint(1, size)
m = size if kind in ("same", "tail", "blocks") else rng.randint(1, size)
letters = "ab" if kind in ("two", "bad", "blocks") else "abcdefghijklmnopqrstuvwxyz" if kind == "wide" else "abc"
if kind in ("same", "tail"):
    letters = "a"
a = word(n, letters)
b = word(m, letters)
i = j = 0
out = []
turn = 0
while i < n or j < m:
    if kind == "blocks":
        k = rng.randint(1, max(1, size // 10))
    else:
        k = 1
    turn = rng.randint(0, 1)
    for _ in range(k):
        if i < n and (turn == 0 or j >= m):
            out.append(a[i])
            i += 1
        elif j < m:
            out.append(b[j])
            j += 1
c = "".join(out)
if kind == "tail":
    c = c[:-1] + "b"
if kind == "bad":
    s = list(c)
    rng.shuffle(s)
    c = "".join(s)
print(a)
print(b)
print(c)
