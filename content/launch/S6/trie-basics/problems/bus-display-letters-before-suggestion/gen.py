import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n size alphabet top head [mode]
# "flat": every place sold the same, listed in reverse dictionary order.
# "stem": every beginning of a name is a place too, longer names sold more (short ones are never shown).
# "hubs": every beginning of a name is a place too, shorter names sold more.
# "few": two or three ticket values only, so ties are everywhere and the largest numbers appear.
n, size, al, top, head = A[1], A[2], A[3], A[4], A[5]
mode = A[6] if len(A) > 6 else ""
seen = {}
start = "".join(rng.choice(al) for _ in range(head))
tries = 0
while len(seen) < n and tries < 50 * n:
    tries += 1
    seen[start + "".join(rng.choice(al) for _ in range(rng.randint(1, size - head)))] = True
if mode in ("stem", "hubs"):
    every = {}
    for name in seen:
        for k in range(1, len(name) + 1):
            if len(every) < n:
                every[name[:k]] = True
    seen = every
names = list(seen)
if mode == "flat":
    names.sort(reverse=True)
print(len(names))
for name in names:
    if mode == "flat":
        sold = top
    elif mode == "stem":
        sold = len(name) * 1000 + rng.randint(0, 2)
    elif mode == "hubs":
        sold = (13 - len(name)) * 1000 + rng.randint(0, 2)
    elif mode == "few":
        sold = rng.choice([0, top - 1, top])
    else:
        sold = rng.randint(0, top)
    print(name, sold)
