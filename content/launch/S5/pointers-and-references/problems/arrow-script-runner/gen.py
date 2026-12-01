# Args: seed m k [mode]. Prints one script of m commands using at most k variable names.
# The script is simulated while it is made, so every read variable is assigned, every "X.next = ..",
# "X.val = .." and "Y.next" has a non-null X / Y, and no cycle is ever made: X.next = Y is only written
# when the box of Y was made after the box of X (or Y is null). Prints stay within 10^5 values in total.
# Modes: random (default), alias (many X = Y, then changes through one name and prints through the other),
#        long (mostly building and linking, few prints of long chains), nulls (many nulls and prints of null),
#        copytrap (link X.next = Y, change Y.val, print X),
#        train (one long chain built with a tail pointer: u = new, t.next = u, t = u; printed now and then).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, m, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

names = set()
while len(names) < k:
    w = "".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(1, 3)))
    if w not in ("new", "null"):
        names.add(w)
names = sorted(names)
if mode == "train":
    names = ["h", "t", "u"]
var = {}  # name -> box (0 = null)
val, nxt = [0], [0]
budget = 100000
cmds = []


def chain_len(b):
    c = 0
    while b:
        c += 1
        b = nxt[b]
    return c


def assigned():
    return [x for x in names if x in var]


def nonnull():
    return [x for x in names if var.get(x, 0)]


def emit(line):
    cmds.append(line)


def op_new(x=None):
    x = x or rng.choice(names)
    v = rng.randint(-1000, 1000)
    val.append(v)
    nxt.append(0)
    var[x] = len(val) - 1
    emit(f"{x} = new {v}")


def op_print(x=None):
    global budget
    a = assigned()
    if not a:
        return False
    x = x or rng.choice(a)
    ln = chain_len(var[x])
    if ln > budget:
        return False
    budget -= max(ln, 1)
    emit(f"print {x}")
    return True


def op_link(x=None, y=None):
    nn = nonnull()
    if not nn:
        return False
    x = x or rng.choice(nn)
    bx = var[x]
    if y is None:
        later = [z for z in assigned() if var[z] > bx]
        if later and rng.random() < 0.85:
            y = rng.choice(later)
        else:
            y = "null"
    by = 0 if y == "null" else var[y]
    if by and by <= bx:
        return False
    nxt[bx] = by
    emit(f"{x}.next = {y}")
    return True


def op_val(x=None):
    nn = nonnull()
    if not nn:
        return False
    x = x or rng.choice(nn)
    v = rng.randint(-1000, 1000)
    val[var[x]] = v
    emit(f"{x}.val = {v}")
    return True


def op_alias(x=None, y=None):
    a = assigned()
    if not a:
        return False
    x = x or rng.choice(names)
    if y is None:
        y = "null" if rng.random() < (0.3 if mode == "nulls" else 0.05) else rng.choice(a)
    var[x] = 0 if y == "null" else var[y]
    emit(f"{x} = {y}")
    return True


def op_follow(x=None):
    nn = nonnull()
    if not nn:
        return False
    y = rng.choice(nn)
    x = x or rng.choice(names)
    var[x] = nxt[var[y]]
    emit(f"{x} = {y}.next")
    return True


weights = {
    "random": [("new", 3), ("link", 3), ("val", 2), ("alias", 2), ("follow", 2), ("print", 2)],
    "alias": [("new", 2), ("link", 2), ("val", 3), ("alias", 4), ("follow", 1), ("print", 3)],
    "long": [("new", 5), ("link", 6), ("val", 1), ("alias", 1), ("follow", 2), ("print", 1)],
    "nulls": [("new", 2), ("link", 2), ("val", 1), ("alias", 3), ("follow", 3), ("print", 3)],
    "copytrap": [("new", 1)],
    "train": [("new", 1)],
}[mode]
ops = [o for o, w in weights for _ in range(w)]
while len(cmds) < m:
    if not var:
        op_new("h" if mode == "train" else None)
        continue
    if mode == "train":
        if len(cmds) == 1:
            op_alias("t", "h")
            continue
        if m - len(cmds) < 3:
            if not op_print("h"):
                op_val("t")
            continue
        op_new("u")
        op_link("t", "u")
        op_alias("t", "u")
        if rng.random() < 0.02:
            op_print("h")
        continue
    if mode == "copytrap":
        # X = new, Y = new, X.next = Y, (sometimes Z = X), Y.val = v, print X (or Z)
        if m - len(cmds) < 6:
            if not op_print():
                op_new()
            continue
        x, y = rng.sample(names, 2)
        op_new(x)
        op_new(y)
        op_link(x, y)
        target = x
        if rng.random() < 0.5:
            z = rng.choice([w for w in names if w not in (x, y)] or [x])
            op_alias(z, x)
            target = z
        op_val(y)
        if not op_print(target):
            op_new()
        continue
    o = rng.choice(ops)
    ok = {"new": lambda: op_new() or True, "link": op_link, "val": op_val, "alias": op_alias,
          "follow": op_follow, "print": op_print}[o]()
    if not ok:
        op_new()
cmds = cmds[:m]
print(len(cmds))
print("\n".join(cmds))
