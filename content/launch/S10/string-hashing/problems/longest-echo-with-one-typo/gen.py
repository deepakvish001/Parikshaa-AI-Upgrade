import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
abc = "abcdefghijklmnopqrstuvwxyz"
def rand(size, letters):
    return "".join(rng.choice(letters) for _ in range(size))
if kind == "thue":
    k = A[3]
    one = "".join("ab"[bin(i).count("1") % 2] for i in range(1 << k))
    two = "".join("ba"[bin(i).count("1") % 2] for i in range(1 << k))
    s = one + two
    s = rand(n - len(s), "cdefgh") + s
elif kind in ("planted", "double"):
    s = list(rand(n, abc if n > 100 else "abcd"))
    half = rng.randint(max(1, n // 5), max(1, n // 2))
    at = rng.randint(0, n - 2 * half)
    s[at + half:at + 2 * half] = s[at:at + half]
    for _ in range(1 if kind == "planted" else 2):
        spot = at + half + rng.randrange(half)
        s[spot] = rng.choice([c for c in "abcd" if c != s[spot]])
    s = "".join(s)
elif kind == "same":
    s = "a" * n
elif kind == "nearly":
    t = ["a"] * n
    for _ in range(rng.randint(2, 6)):
        t[rng.randrange(n)] = "b"
    s = "".join(t)
elif kind == "two":
    s = rand(n, "ab")
elif kind == "three":
    s = rand(n, "abc")
else:
    s = rand(n, abc)
print(n)
print(s)
