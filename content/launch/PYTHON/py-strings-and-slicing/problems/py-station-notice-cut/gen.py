import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
letters = "ab" if kind in ("tiny", "repeat") else "abcdeAB12"
def text(n):
    s = "".join(rng.choice(letters + " ") for _ in range(n))
    return " ".join(s.split()) or "a"
print(q)
for _ in range(q):
    size = rng.randint(1, 100 if kind == "big" else 12)
    colons = {"none": 0, "one": 1, "many": 3}.get(kind, rng.randint(0, 3))
    s = text(size)[:max(1, 100 - colons)]
    for _ in range(colons):
        i = rng.randint(0, len(s))
        s = s[:i] + ":" + s[i:]
    s = s.strip()
    print(s)
    if rng.randint(1, 3) == 1:
        w = "".join(rng.choice("xyz:") for _ in range(rng.randint(1, 3)))
    else:
        i = rng.randrange(len(s))
        w = s[i:i + rng.randint(1, 4)].strip() or "a"
    print(w)
