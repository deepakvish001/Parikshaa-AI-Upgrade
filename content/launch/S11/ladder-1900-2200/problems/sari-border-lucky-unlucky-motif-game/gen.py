import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefgh"
words = []
if kind == "small":
    k = rng.randint(1, 3)
    for _ in range(rng.randint(1, 2 * n)):
        t = "U" if rng.random() < 0.6 else "L"
        words.append((t, "".join(rng.choice(letters[:k]) for _ in range(rng.randint(1, 4)))))
elif kind == "tight":
    k = 2
    for _ in range(rng.randint(2, n + 2)):
        words.append(("U" if rng.random() < 0.8 else "L", "".join(rng.choice("ab") for _ in range(rng.randint(2, 5)))))
elif kind == "chain":
    k = 1
    words.append(("U", "a" * n))
elif kind == "chainlucky":
    k = 1
    words.append(("L", "a" * n))
elif kind == "forced":
    k = 2
    half = (n - 1) // 2
    words = [("U", "b"), ("L" if rng.random() < 0.5 else "U", "a" * half), ("U", "a" * (half - 1) + "b")]
elif kind == "inner":
    k = 3
    body = "".join(rng.choice("abc") for _ in range(n // 2))
    words = [("U", body + "a"), ("L", body[-30:]), ("U", body[-12:-1]), ("L", "c" + body[:40])]
elif kind == "many":
    k = 8
    seen = 0
    while seen < n - 8:
        w = "".join(rng.choice(letters) for _ in range(rng.randint(2, 8)))
        words.append(("U" if rng.random() < 0.9 else "L", w))
        seen += len(w)
else:
    k = 8
    words = [("U", c + c) for c in letters]
    words.append(("U", "a" * (n // 2)))
    words.append(("L", "".join(rng.choice(letters) for _ in range(n // 3))))
rng.shuffle(words)
print(k, len(words))
for t, w in words:
    print(t, w)
