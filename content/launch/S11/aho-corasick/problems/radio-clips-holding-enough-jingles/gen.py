import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
letters = "abc"[: rng.randint(1, 3)]
if kind in ("mix", "one", "max"):
    show = "".join(rng.choice(letters) for _ in range(n))
    top = max(1, min(5 if n < 100 else 12, 10**5 // m))
    words = ["".join(rng.choice(letters) for _ in range(rng.randint(1, top))) for _ in range(m)]
    k = 1 if kind == "one" else rng.randint(1, 3 if kind == "mix" else 40)
    if n < 100 and rng.random() < 0.15:
        k = rng.randint(1, n)
elif kind == "nest":
    show = "".join("b" if rng.random() < 0.08 else "a" for _ in range(n))
    words = ["a" * rng.randint(2, 4) + rng.choice(["", "b"]) for _ in range(m)]
    words.append("a" * rng.randint(1, 3))
    words = words[: max(1, m)]
    k = rng.randint(1, 3)
elif kind == "inside":
    show = "".join(rng.choice("ab") for _ in range(n))
    at = rng.randint(0, max(0, n - 6))
    words = [show[at : at + 6], show[at + 3 : at + 5] or "a"] + [show[i : i + 4] or "b" for i in range(0, max(1, m - 2))]
    words = words[:m]
    k = rng.randint(1, 3)
elif kind == "beats":
    show = "a" * n
    words = ["a"]
    k = n // 2 if m == 1 else n
elif kind == "two":
    show = "a" * n
    words = ["a"]
    k = m
elif kind == "ladder":
    show = "a" * n
    words = ["a" * i for i in range(2, m + 2)]
    k = 2
elif kind == "none":
    show = "a" * n
    words = ["b"] * m
    k = 1
else:
    show = "".join(rng.choice("ab") for _ in range(n))
    words = ["ab"]
    k = 1000
print(n, len(words), max(1, min(k, n)))
print(show)
print("\n".join(words))
