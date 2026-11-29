# Args: seed n m qlo qhi dlo dhi [mode]. Prints one test: n items with qty in qlo..qhi, then m updates
# with delta in dlo..dhi on codes that exist.
# Modes: random (default), drain (most deltas are negative and many would go below 0),
#        exact (some deltas bring a qty to exactly 0), one (every update is on one item),
#        long (every code has 10 characters).
import random
import string
import sys

POOL = ["RICE", "DAL", "OIL", "ATTA", "SUGAR", "SALT", "TEA", "SOAP", "GHEE", "MILK", "JAM", "PEN", "BISCUIT",
        "MAGGI", "POHA", "RAVA", "BESAN", "JEERA", "HALDI", "MIRCHI", "CHANA", "RAJMA", "MOONG", "SOOJI"]
ALPHA = string.ascii_uppercase + string.digits

args = sys.stdin.readline().split()
seed, n, m, qlo, qhi, dlo, dhi = map(int, args[:7])
mode = args[7] if len(args) > 7 else "random"
rng = random.Random(seed)

codes, seen = [], set()
while len(codes) < n:
    if mode == "long":
        c = rng.choice(string.ascii_uppercase) + "".join(rng.choice(ALPHA) for _ in range(9))
    elif rng.random() < 0.5:
        c = rng.choice(POOL) + ("" if rng.random() < 0.5 else str(rng.randint(1, 99)))
    else:
        c = rng.choice(string.ascii_uppercase) + "".join(rng.choice(ALPHA) for _ in range(rng.randint(0, 9)))
    if c not in seen:
        seen.add(c)
        codes.append(c)
qty = [rng.randint(qlo, qhi) for _ in range(n)]
cur = qty[:]
ups = []
target = rng.randrange(n)
for _ in range(m):
    j = target if mode == "one" else rng.randrange(n)
    if mode == "drain":
        d = rng.randint(dlo, min(dhi, 0)) if rng.random() < 0.85 else rng.randint(0, dhi)
    elif mode == "exact" and rng.random() < 0.4 and -cur[j] >= dlo:
        d = -cur[j]
    else:
        d = rng.randint(dlo, dhi)
    if cur[j] + d >= 0:
        cur[j] += d
    ups.append(codes[j] + " " + str(d))
lines = [str(n)] + [c + " " + str(q) for c, q in zip(codes, qty)] + [str(m)] + ups
print("\n".join(lines))
