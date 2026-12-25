# Args: seed n maxt guards mode. Prints one test: n shifts "g l r" with 1 <= g <= guards,
# 0 <= l < r <= maxt, and the shifts of one guard never overlap (they may touch).
# Modes:
#   random   each guard works shifts one after another with random gaps
#   relay    shifts that hand over exactly: a shift starts where another one ends
#   crowd    long shifts, many guards at once (little solo time)
#   sparse   short shifts far apart (much solo time)
#   double   every shift is worked by two guards at the same time (no solo time at all)
#   mix      each guard picks one of the shapes above
#   tie      every guard gets exactly the same solo time, one short shift per turn, never together (the best
#            guard is the smallest number; the longest stretch is one shift)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxt, guards = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
ids = rng.sample(range(1, 100001), guards) if guards <= 100000 else list(range(1, guards + 1))
last = {g: (rng.randint(0, maxt * 3 // 4) if mode in ('random', 'crowd', 'sparse', 'mix') else 0) for g in ids}
cursor = 0  # relay: the end of the last handed-over shift
out = []
ends = [0]


def place(g, length, gap):
    l = last[g] + gap
    if l >= maxt:
        return None
    r = min(maxt, l + max(1, length))
    last[g] = r
    return (g, l, r)


if mode == "tie":
    order = ids * (n // len(ids))
    rng.shuffle(order)
    step = maxt // len(order)
    size = max(1, step - 1)
    out = [(g, i * step, i * step + size) for i, g in enumerate(order)]
tries = 0
while mode != "tie" and len(out) < n and tries < 50 * n:
    tries += 1
    m = rng.choice(["random", "relay", "crowd", "sparse"]) if mode == "mix" else mode
    g = rng.choice(ids)
    if m == "double":
        if len(ids) < 2 or len(out) + 2 > n:
            break
        g1, g2 = rng.sample(ids, 2)
        l = max(last[g1], last[g2]) + rng.randint(0, max(1, maxt // (4 * n)))
        if l >= maxt:
            continue
        r = min(maxt, l + rng.randint(1, max(1, maxt // n)))
        last[g1] = last[g2] = r
        out.append((g1, l, r))
        out.append((g2, l, r))
        continue
    if m == "relay":
        # a baton along the timeline: start where the last relay shift ended (or a little
        # before it, so two guards overlap), often by the same guard again
        prev = out[-1][0] if out else g
        g = prev if rng.random() < 0.35 and last[prev] <= cursor else g
        start = cursor - (rng.randint(1, 3) if rng.random() < 0.2 else 0)
        if start < last[g]:
            start = max(cursor, last[g])
        if start >= maxt:
            break
        r = min(maxt, start + rng.randint(1, max(1, 2 * maxt // n)))
        last[g] = r
        cursor = max(cursor, r)
        s = (g, start, r)
    elif m == "crowd":
        s = place(g, rng.randint(maxt // 10 + 1, maxt // 3 + 1), rng.randint(0, max(1, maxt // 50)))
    elif m == "sparse":
        s = place(g, rng.randint(1, max(1, maxt // (4 * n))), rng.randint(0, max(1, 3 * maxt // n)))
    else:
        s = place(g, rng.randint(1, max(1, 3 * maxt // n)), rng.randint(0, max(1, maxt // n)))
    if s:
        out.append(s)
        ends.append(s[2])
if not out:
    out.append((ids[0], 0, 1))
rng.shuffle(out)
print(len(out))
print("\n".join(f"{g} {l} {r}" for g, l, r in out))
