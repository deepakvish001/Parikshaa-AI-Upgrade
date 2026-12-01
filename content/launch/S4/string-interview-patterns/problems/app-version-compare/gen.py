# Args: seed q maxparts maxdig zmax mode. Prints one test: "q", then q lines "a b".
# A random part has 1..maxdig significant digits (or is 0), and sometimes 1..zmax leading zeros.
# The input is capped at 8 * 10^5 characters, so the tests with q = 10^5 use 1-digit versions and
# the tests with very long runs of leading zeros have only 1 or 2 pairs.
# mode:
#   rand    - a and b drawn independently
#   close   - b is a near copy of a: the same parts with other leading zeros, extra or fewer ".0"
#             parts at the end, or 1 part changed by 1 (many '=' answers and late differences)
#   lexi    - parts like 10 vs 9 or 100 vs 099 where string order and number order disagree
#   zeropad - a part with exactly zmax leading zeros against a short part (catches padding with
#             1 zero at a time)
#   tiny    - a and b are single digits (the most pairs)
#   manyzero - a has zmax parts, each 0 or 00, and maybe a last part 1; b is 0 (missing parts are 0)
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxparts, maxdig, zmax = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)


def value():
    if rng.random() < 0.15:
        return 0
    d = rng.randint(1, maxdig)
    return rng.randint(10 ** (d - 1), 10 ** d - 1)


def zeros():
    return "0" * rng.randint(1, zmax) if zmax > 0 and rng.random() < 0.3 else ""


def show(vals):
    return ".".join(zeros() + str(v) for v in vals)


def pair():
    if mode == "tiny":
        return str(rng.randint(0, 9)), str(rng.randint(0, 9))
    if mode == "manyzero":
        a = ".".join(rng.choice(["0", "00"]) for _ in range(zmax))
        if rng.random() < 0.5:
            a += ".1"
        return (a, "0") if rng.random() < 0.5 else ("0", a)
    if mode == "zeropad":
        head = [rng.randint(0, 9) for _ in range(rng.randint(0, 2))]
        x, y = rng.randint(0, 9), rng.randint(0, 9)
        a = ".".join([str(v) for v in head] + ["0" * zmax + str(x)])
        b = ".".join([str(v) for v in head] + [str(y)])
        return (a, b) if rng.random() < 0.5 else (b, a)
    if mode == "lexi":
        n = rng.randint(1, maxparts)
        va = [value() for _ in range(n)]
        vb = list(va)
        k = rng.randrange(n)
        d = rng.randint(1, max(1, maxdig - 1))
        va[k] = 10 ** d + rng.randint(0, 5)          # like 10, 100, 1003
        vb[k] = rng.randint(2, 9) * 10 ** (d - 1) + rng.randint(0, 10 ** (d - 1) - 1) if d > 1 else rng.randint(2, 9)
        a = ".".join(str(v) for v in va)
        b = ".".join(("0" if rng.random() < 0.3 else "") + str(v) for v in vb)
        return (a, b) if rng.random() < 0.5 else (b, a)
    n = rng.randint(1, maxparts)
    va = [value() for _ in range(n)]
    if mode == "rand":
        vb = [value() for _ in range(rng.randint(1, maxparts))]
    else:
        vb = list(va)
        op = rng.randint(0, 3)
        if op == 1:
            vb += [0] * rng.randint(1, 3)
        elif op == 2:
            while len(vb) > 1 and vb[-1] == 0:
                vb.pop()
            if rng.random() < 0.5:
                vb += [rng.randint(0, 2)]
        elif op == 3:
            k = rng.randrange(n)
            nv = vb[k] + rng.choice([-1, 1])
            if nv < 0 or len(str(nv)) > maxdig:
                nv = vb[k] - 1 if vb[k] > 0 else 1
            vb[k] = nv
    a, b = show(va), show(vb)
    return (a, b) if rng.random() < 0.5 else (b, a)


lines = [str(q)]
for _ in range(q):
    a, b = pair()
    lines.append(a + " " + b)
sys.stdout.write("\n".join(lines) + "\n")
