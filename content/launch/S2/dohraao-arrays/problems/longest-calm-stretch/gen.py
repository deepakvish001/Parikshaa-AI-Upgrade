# Args: seed n lo hi d [mode]. Prints one test.
# Modes: random (default: every reading uniform in lo..hi),
#        walk (mostly calm steps of size <= d, sometimes a jump bigger than d),
#        endlong (like walk, but the last third of the readings is one calm stretch),
#        drops (calm steps go up; the jumps are mostly big drops, which a missing abs takes as calm),
#        allcalm (every step is calm).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, d = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def step_from(v, s):
    # Move v by s, or by -s if that leaves the range; clamp as a last resort.
    if lo <= v + s <= hi:
        return v + s
    if lo <= v - s <= hi:
        return v - s
    return max(lo, min(hi, v + s))


def calm(v):
    if hi - lo <= d:
        return rng.randint(lo, hi)
    return step_from(v, rng.randint(-d, d))


def jump(v, down=None):
    big = rng.randint(d + 1, d + 1 + max(10, d))
    if down is None:
        down = rng.random() < 0.5
    return step_from(v, -big if down else big)


a = [rng.randint(lo, hi)]
for k in range(1, n):
    v = a[-1]
    if mode == "random":
        a.append(rng.randint(lo, hi))
    elif mode == "allcalm":
        a.append(calm(v))
    elif mode == "endlong":
        if k >= n - n // 3:
            a.append(calm(v))
        else:
            a.append(calm(v) if rng.random() < 0.6 else jump(v))
    elif mode == "drops":
        if rng.random() < 0.75:
            a.append(step_from(v, rng.randint(0, d)))
        else:
            a.append(jump(v, down=rng.random() < 0.8))
    else:
        a.append(calm(v) if rng.random() < 0.8 else jump(v))
print(n, d)
print(" ".join(map(str, a)))
