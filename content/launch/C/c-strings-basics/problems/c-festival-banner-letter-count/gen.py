import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
up = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
low = up.lower()
dig = "0123456789"
all_chars = "".join(chr(i) for i in range(33, 127))
pools = {"mix": "ABZabz019!@#_~", "ends": "AZaz09@[`{/:", "any": all_chars, "upper": up, "digits": dig, "signs": "!@#$%^&*()-_=+[]{};:,.<>/?", "full": all_chars}
print(t)
for _ in range(t):
    n = 100 if kind == "full" else rng.randint(1, 12)
    print("".join(rng.choice(pools[kind]) for _ in range(n)))
