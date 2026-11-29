# Args: seed n maxr [mode]. Prints one test: n receipt lines "item qty price".
# Modes: random (default), smallpaise (paise 00..09), float (paise that a double cannot hold exactly),
#        big (qty 1000 and rupees near maxr), zero (some prices 0.00), allzero (every price 0.00).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxr = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
items = ["rice", "dal", "atta", "sugar", "salt", "soap", "oil", "tea", "milk", "ghee", "biscuit", "pen",
         "toffee", "eraser", "notebook", "candle", "agarbatti", "matchbox", "poha", "besan", "jaggery"]
tricky = [29, 57, 15, 35, 58, 69, 7, 1, 3, 9, 13, 33, 67, 99]
lines = [str(n)]
for _ in range(n):
    qty = rng.randint(1, 1000) if rng.random() < 0.3 else rng.randint(1, 12)
    rupees = rng.randint(0, maxr)
    paise = rng.randint(0, 99)
    if mode == "smallpaise":
        paise = rng.randint(0, 9)
    elif mode == "float":
        paise = rng.choice(tricky)
        rupees = rng.randint(0, min(maxr, 20))
    elif mode == "big":
        qty = 1000 if rng.random() < 0.7 else rng.randint(900, 1000)
        rupees = maxr - rng.randint(0, 5) if maxr > 5 else maxr
    elif mode == "zero" and rng.random() < 0.4:
        rupees, paise = 0, 0
    elif mode == "allzero":
        rupees, paise = 0, 0
    lines.append(f"{rng.choice(items)} {qty} {rupees}.{paise:02d}")
print("\n".join(lines))
