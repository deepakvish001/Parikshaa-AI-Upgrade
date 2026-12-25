import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def word(letters, lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))
def build(words, n):
    out = ""
    while len(out) < n:
        w = rng.choice(words)
        if len(out) + len(w) > n:
            break
        out += w
    return out or words[0]
n = int(A[2])
if kind in ("yes", "spoil", "rand"):
    letters = "ab" if rng.random() < 0.5 else "abc"
    small = n <= 30
    words = [word(letters, 1 if small else 2, 4 if small else 20) for _ in range(rng.randint(2, 6) if small else 1000)]
    text = build(words, n)
    if kind == "spoil":
        i = rng.randrange(len(text))
        text = text[:i] + rng.choice(letters + "z") + text[i + 1:]
    if kind == "rand":
        text = word(letters, n, n)
elif kind == "trap":
    words = ["aaa", "aa", "ab", "b" * rng.randint(2, 4)]
    text = "a" * rng.randint(1, max(1, n - 3)) + rng.choice(["b", "ab", "bb", "a"])
elif kind == "dead":
    words = ["a" * i for i in range(1, 21)]
    text = "a" * (n - 1) + "b"
elif kind == "deadmid":
    words = ["a" * i for i in range(1, 21)]
    text = "a" * (n // 2) + "b" + "a" * (n - n // 2 - 1)
else:
    words = ["a" * 20, "a" * 19]
    text = "a" * n
words = words[:1000]
print(text)
print(len(words))
print(*words)
