import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, size = A[1], A[2], A[3]
def piece(text, lo, hi):
    length = rng.randint(lo, min(hi, len(text)))
    at = rng.randint(0, len(text) - length)
    return text[at:at + length]
def rnd(alpha, length):
    return "".join(rng.choice(alpha) for _ in range(length))
words = []
if kind == "ab":
    words = [rnd("ab", rng.randint(1, size)) for _ in range(n)]
elif kind == "abc":
    words = [rnd("abc", rng.randint(2, size)) for _ in range(n)]
elif kind == "hidden":
    base = rnd("abcd", size * 3)
    words = [piece(base, 2, size) for _ in range(n)]
elif kind == "inside":
    big = [rnd("abc", size) for _ in range(max(1, n // 3))]
    words = list(big)
    while len(words) < n:
        words.append(piece(rng.choice(big), 1, size - 1))
elif kind == "full":
    words = [rnd("ab", size) for _ in range(n)]
elif kind == "distinct":
    words = [rnd("abcdefghijklmnopqrstuvwxyz", size) for _ in range(n)]
elif kind == "cycle":
    base = rnd("abc", rng.randint(3, 6)) * 20
    words = [base[i % 6:i % 6 + size] for i in range(n)]
elif kind == "trap":
    half = size // 2
    words = []
    for i in range(n):
        words.append((rnd("ab", 2) * size)[:half] + (rnd("ab", 2) * size)[:size - half])
rng.shuffle(words)
print(len(words))
for w in words:
    print(w)
