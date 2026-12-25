import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
flip = dict(zip("ilovwxbdpq", "ilovwxdbqp"))
if kind == "same":
    s = "o" * n
elif kind == "pair":
    s = ("bd" * n)[:n]
elif kind == "dead":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "plain":
    s = "".join(rng.choice("bpd") for _ in range(n))
elif kind == "built":
    half = [rng.choice("bdpqov") for _ in range(n // 2)]
    mid = rng.choice("ox") if n % 2 else ""
    s = "".join(half) + mid + "".join(flip[c] for c in reversed(half))
    if rng.random() < 0.5 and n > 2:
        j = rng.randrange(n)
        s = s[:j] + rng.choice("abdox") + s[j + 1:]
elif kind == "blocks":
    s = ""
    while len(s) < n:
        s += rng.choice(["bd", "o", "pq", "b", "x", "a", "owo"])
    s = s[:n]
elif kind == "spike":
    s = "o" * (n // 2) + "a" + "o" * (n - n // 2 - 1)
else:
    s = "".join(rng.choice("abdpqox") for _ in range(n))
print(s)
