import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
letters = "abcdefghijklmnopqrstuvwxyz"
table = {}

def add(two, value):
    table[two] = value

if kind == "tiny":
    k = rng.randint(2, 3)
    s = "".join(rng.choice(letters[:k]) for _ in range(n))
    for x in letters[:k]:
        for y in letters[:k]:
            if rng.random() < 0.5:
                add(x + y, rng.randint(1, 9))
elif kind == "nested":
    half = [rng.choice("abc") for _ in range(n // 2)]
    s = "".join(half) + "".join({"a": "x", "b": "y", "c": "z"}[c] for c in reversed(half))
    s += "a" * (n - len(s))
    for two in ("ax", "by", "cz"):
        add(two, rng.randint(1, 20))
    add("ab", rng.randint(1, 20))
    add("yx", rng.randint(1, 20))
elif kind == "trap":
    s = ("abcd" * n)[:n]
    add("bc", 1)
    add("ad", 10)
    add("ab", rng.randint(3, 6))
    add("cd", rng.randint(3, 6))
elif kind == "allrich":
    s = "a" * n
    add("aa", big)
elif kind == "nopair":
    s = "".join(rng.choice("ab") for _ in range(n))
    add("cc", 5)
elif kind == "all":
    s = "".join(rng.choice(letters) for _ in range(n))
    for x in letters:
        for y in letters:
            add(x + y, rng.randint(1, big))
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
    add("ab", rng.randint(big // 2, big))
    add("ba", rng.randint(1, big))
else:
    s = "".join(rng.choice("abcde") for _ in range(n))
    for x in "abcde":
        for y in "abcde":
            if rng.random() < 0.3:
                add(x + y, rng.randint(1, big))
print(s)
print(len(table))
for two, value in table.items():
    print(two, value)
