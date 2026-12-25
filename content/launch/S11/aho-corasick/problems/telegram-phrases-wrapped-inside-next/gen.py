import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, kind = A[1], A[2]
LIMIT = 2 * 10**5
TOP = 10**9
abc = "abcdefghijklmnopqrstuvwxyz"
seen = {}


def put(w, f=None):
    if w and w not in seen and len(seen) < m and sum_len[0] + len(w) <= LIMIT:
        seen[w] = f or rng.randint(1, 20 if kind in ("mix", "grow") else TOP)
        sum_len[0] += len(w)


sum_len = [0]
if kind in ("mix", "rich"):
    letters = abc[: rng.randint(1, 3)]
    base = "".join(rng.choice(letters) for _ in range(30))
    for _ in range(20 * m):
        length = rng.randint(1, 9)
        at = rng.randint(0, 29)
        put(base[at : at + length] if rng.random() < 0.6 else "".join(rng.choice(letters) for _ in range(length)))
elif kind == "grow":
    word = "a"
    for _ in range(20 * m):
        put(word)
        add = rng.choice("ab")
        other = rng.choice("ab")
        word = rng.choice([add + word, word + other, add + word + other])
        if len(word) > 14:
            word = rng.choice("ab")
elif kind == "nest":
    word = "a"
    for i in range(m):
        put(word, TOP)
        word = "a" + word + "a"
elif kind == "nestmix":
    left, right = "", ""
    while len(seen) < m and sum_len[0] < LIMIT - 1000:
        put(left + "a" + right, TOP)
        left = rng.choice("ab") + left
        right = right + rng.choice("ab")
elif kind == "short":
    for _ in range(3 * m):
        put("".join(rng.choice(abc) for _ in range(rng.randint(1, 5))))
elif kind == "long":
    while sum_len[0] < LIMIT - 2000 and len(seen) < m:
        put("".join(rng.choice("ab") for _ in range(rng.randint(1, 2 * LIMIT // m))))
elif kind == "one":
    put("a" * LIMIT, TOP)
else:
    for i in range(1, m + 1):
        put("a" * i, TOP)
print(len(seen))
for w, f in seen.items():
    print(w, f)
