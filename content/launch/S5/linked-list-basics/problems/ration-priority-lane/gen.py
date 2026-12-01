# Args: seed t qmin qmax [mode]. Prints t days; each has q in qmin..qmax operations.
# Card numbers are in 1..99999.
# Modes: random (default: join 40%, vip 20%, serve 40%),
#        drain (serve 55%: the line is often empty and serve often finds nobody),
#        refill (rounds of: a few joins/vips, serve until empty and one more, then vip, then join;
#                this hits "the line just became empty" again and again),
#        joins (only joins: one long line, for the walk-to-the-end idea),
#        vips (only vips and a few serves at the end),
#        mix (each day picks one of random, drain, refill).
# The sum of q over all days must stay at most 5 * 10^4.
import random
import sys

args = sys.stdin.readline().split()
seed, t, qmin, qmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def card():
    return rng.randint(1, 99999)


def day(m, q):
    ops = []
    size = 0
    if m == "joins":
        return [f"join {card()}" for _ in range(q)]
    if m == "vips":
        k = max(1, q * 9 // 10)
        ops = [f"vip {card()}" for _ in range(k)]
        return ops + ["serve"] * (q - k)
    if m == "refill":
        while len(ops) < q:
            for _ in range(rng.randint(1, 4)):
                ops.append(f"join {card()}" if rng.random() < 0.5 else f"vip {card()}")
                size += 1
            ops += ["serve"] * (size + 1)
            size = 0
            ops.append(f"vip {card()}")
            ops.append(f"join {card()}")
            size = 2
        return ops[:q]
    pj, pv = (0.4, 0.2) if m == "random" else (0.25, 0.2)
    for _ in range(q):
        r = rng.random()
        if r < pj:
            ops.append(f"join {card()}")
        elif r < pj + pv:
            ops.append(f"vip {card()}")
        else:
            ops.append("serve")
    return ops


lines = [str(t)]
total = 0
for _ in range(t):
    m = rng.choice(["random", "drain", "refill"]) if mode == "mix" else mode
    q = rng.randint(qmin, qmax)
    total += q
    ops = day(m, q)
    assert len(ops) == q
    lines.append(str(q))
    lines += ops
assert total <= 50000, total
print("\n".join(lines))
