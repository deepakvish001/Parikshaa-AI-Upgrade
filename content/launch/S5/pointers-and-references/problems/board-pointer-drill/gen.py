# Args: seed m names vmax [mode]. Prints one script of m lines using `names` variable names.
# Values are in -vmax..vmax (small vmax makes equal numbers in different boxes common).
# Modes: random (default), alias (many "x = y" and "x.val" lines, then checks),
#        renew (many "x = new" on names that share a box, to catch box reuse),
#        nulls (many "x = null" and prints of null names).
# A "x.val = v" line is only made when x points to a box. The last line is always a print or same.
import random
import sys

args = sys.stdin.readline().split()
seed, m, k, vmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
POOL = ["a", "b", "c", "p", "q", "r", "x", "y", "head", "tail", "cur", "temp", "node", "first", "second",
        "riya", "aman", "meera", "kabir", "zoya", "dev", "isha", "om", "tara"]
names = POOL[:k] if k <= len(POOL) else POOL + ["v" + "".join(rng.choice("abcdefghij") for _ in range(6)) for _ in range(k - len(POOL))]
names = list(dict.fromkeys(names))
box = {}  # name -> box id or None (a model only to know who is null)
nbox = 0


def value():
    return rng.randint(-vmax, vmax)


weights = {
    "random": [3, 3, 1, 2, 3, 2],
    "alias": [1, 5, 1, 4, 3, 3],
    "renew": [5, 4, 0, 1, 3, 3],
    "nulls": [2, 3, 4, 1, 3, 2],
}[mode]
lines = []
for i in range(m):
    last = i == m - 1
    live = [n for n in names if box.get(n) is not None]
    while True:
        kind = "show" if last else rng.choices(["new", "copy", "null", "write", "print", "same"], weights)[0]
        if kind == "show":
            kind = rng.choice(["print", "same"])
        if kind == "write" and not live:
            continue
        break
    x = rng.choice(names)
    if kind == "new":
        if mode == "renew" and live and rng.random() < 0.7:
            x = rng.choice(live)
        lines.append(f"{x} = new {value()}")
        box[x] = nbox
        nbox += 1
    elif kind == "copy":
        y = rng.choice(live) if live and rng.random() < 0.8 else rng.choice(names)
        lines.append(f"{x} = {y}")
        box[x] = box.get(y)
    elif kind == "null":
        lines.append(f"{x} = null")
        box[x] = None
    elif kind == "write":
        x = rng.choice(live)
        lines.append(f"{x}.val = {value()}")
    elif kind == "print":
        lines.append(f"print {x}")
    else:
        y = rng.choice(names)
        lines.append(f"same {x} {y}")
print(m)
print("\n".join(lines))
