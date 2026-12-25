import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "ABCD" if kind != "two" else "AB"
key = [rng.choice(letters) for _ in range(n)]
if kind in ("rand", "two"):
    sheet = [rng.choice(letters + ".") for _ in range(n)]
elif kind == "perfect":
    sheet = key[:]
elif kind == "blank":
    sheet = ["."] * n
elif kind == "wrong":
    sheet = [rng.choice([c for c in letters if c != k]) for k in key]
else:
    p = rng.randrange(n)
    if kind == "top":
        p = 0
    sheet = key[:]
    sheet.insert(p, rng.choice(letters + "."))
    sheet.pop()
    if kind == "noisy":
        for i in range(min(n, 1 + n // 6)):
            j = rng.randrange(max(1, p))
            sheet[j] = rng.choice(letters + ".")
    if kind == "late":
        for i in range(n // 2):
            sheet[i] = rng.choice(letters)
print(n)
print("".join(key))
print("".join(sheet))
