# Args: seed n q mode namelen maxp. Prints one test: n, then n lines "name price", then q, then q
# order codes, 1 per line.
# Names are distinct, 1..namelen lowercase letters, never "none". Prices are 1..maxp.
# Size: with n = 20, names of 10 letters and q = 3000, the output is at most about 680 KB.
# Modes for the order codes (every code is in 0 .. 2^n - 1):
#   random - uniform codes
#   all    - every code is 2^n - 1 (every dish)
#   zero   - about half the codes are 0, the rest random
#   single - codes with exactly 1 bit set (1 dish), including bit 0 and bit n - 1
#   top    - every code has bit n - 1 set (the last dish is always in)
#   sparse - codes with 1 to 3 bits set
#   mixed  - a mix of 0, 2^n - 1, single bits and random codes
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
namelen = int(args[4]) if len(args) > 4 else 6
maxp = int(args[5]) if len(args) > 5 else 100
rng = random.Random(seed)
full = (1 << n) - 1

names = set()
order = []
while len(order) < n:
    w = "".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(1, namelen)))
    if w != "none" and w not in names:
        names.add(w)
        order.append(w)


def code():
    if mode == "all":
        return full
    if mode == "zero":
        return 0 if rng.random() < 0.5 else rng.randint(0, full)
    if mode == "single":
        return 1 << rng.randint(0, n - 1)
    if mode == "top":
        return (1 << (n - 1)) | rng.randint(0, full >> 1)
    if mode == "sparse":
        m = 0
        for _ in range(rng.randint(1, 3)):
            m |= 1 << rng.randint(0, n - 1)
        return m
    if mode == "mixed":
        r = rng.random()
        if r < 0.15:
            return 0
        if r < 0.3:
            return full
        if r < 0.5:
            return 1 << rng.randint(0, n - 1)
        return rng.randint(0, full)
    return rng.randint(0, full)


codes = [code() for _ in range(q)]
if mode == "single" and q >= 2:
    codes[0], codes[1] = 1, 1 << (n - 1)
lines = [str(n)]
for w in order:
    lines.append(f"{w} {rng.randint(1, maxp)}")
lines.append(str(q))
lines.extend(map(str, codes))
print("\n".join(lines))
