# Args: seed n maxv mode. Prints one test: "n", then the n heights h[1..n].
# Size note: the statement allows n up to 10^5 and h[i] up to 10^9, but 10^5 values of 11 bytes
# would pass the 900 KB test cap. So the tests with n = 10^5 use heights below 10^5 (at most
# 6 bytes per value), and the tests with heights up to 10^9 use n up to 7 * 10^4.
# Modes:
#   random   - every height uniform in 0..maxv (with a small maxv, many flat steps)
#   one      - 1 long mountain: climbs for about 3/4 of the road, then drops to the end
#   onelate  - 1 climb of n - 2 readings, then 2 drops: the peak is next to the end
#   onefirst - 1 climb step, then a drop to the end: the peak is the second reading
#   many     - mountains of random sizes back to back; each valley is shared by 2 mountains
#   flattop  - mountains whose top is 2 equal readings, so they do not count; a few real ones
#   rise     - the road only climbs (answer 0)
#   valley   - the road drops, then climbs (answer 0)
#   zigzag   - 1 2 1 2 1 ... with small noise: the answer is 3
#   plateaus - many mountains with flat parts in the climb or the drop
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


S = max(1, maxv // 40)


def mountain(base, up, down):
    # a strict climb of `up` steps from base, then a strict drop of `down` steps, all in 0..maxv
    ups, v = [], base
    for _ in range(up):
        v += rng.randint(1, S) if v + S + up <= maxv else 1
        ups.append(v)
    peak = v
    down = min(down, peak)  # every drop step is at least 1 and heights stay >= 0
    big = 2 * S if peak > maxv // 2 else S
    downs, v = [], peak
    for j in range(down):
        room = v - (down - j - 1)  # keep room for the remaining drop steps
        v -= rng.randint(1, max(1, min(big, room)))
        downs.append(v)
    return ups, downs


if mode == "one" or mode == "onelate":
    p = (3 * n) // 4 if mode == "one" else n - 3
    h = list(range(0, p + 1))  # 0..p, strictly up
    h += list(range(p - 1, p - 1 - (n - p - 1), -1))
elif mode == "onefirst" and n >= 3:
    h = [n - 2, n - 1] + list(range(n - 2, 0, -1))
elif mode == "many":
    h = [rng.randint(0, 5)]
    while len(h) < n:
        u, d = rng.randint(1, 8), rng.randint(1, 8)
        ups, downs = mountain(h[-1], u, d)
        h += ups + downs
    h = h[:n]
elif mode == "flattop":
    h = [rng.randint(0, 3)]
    while len(h) < n:
        u, d = rng.randint(1, 6), rng.randint(1, 6)
        ups, downs = mountain(h[-1], u, d)
        if rng.random() < 0.8 and downs:
            h += ups + [ups[-1]] + downs
        else:
            h += ups + downs
    h = h[:n]
elif mode == "rise":
    h = sorted(rng.sample(range(0, max(maxv, n) + 1), n))
elif mode == "valley":
    k = n // 2
    left = sorted(rng.sample(range(1, max(maxv, n) + 1), k), reverse=True)
    right = sorted(rng.sample(range(1, max(maxv, n) + 1), n - k))
    h = left + [0] + right
    h = h[:n]
elif mode == "zigzag":
    h = [1 + (i % 2) for i in range(n)]
elif mode == "plateaus":
    h = [rng.randint(0, 3)]
    while len(h) < n:
        u, d = rng.randint(1, 6), rng.randint(1, 6)
        ups, downs = mountain(h[-1], u, d)
        seg = ups + downs
        if rng.random() < 0.5 and len(seg) > 1:
            j = rng.randrange(len(seg))
            seg.insert(j, seg[j])
        h += seg
    h = h[:n]
else:
    h = [rng.randint(0, maxv) for _ in range(n)]
h = [min(max(x, 0), 10**9) for x in h]
print(n)
print(" ".join(map(str, h)))
