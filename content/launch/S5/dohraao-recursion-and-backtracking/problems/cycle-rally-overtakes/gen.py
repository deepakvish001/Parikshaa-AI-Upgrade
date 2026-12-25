# Args: seed n g D lo hi [mode]. Prints one test: n riders, start gap g, route D km,
# paces in lo..hi seconds per km.
# Modes: random (default),
#        down (paces fall by about D-independent steps, so later riders are faster: many overtakes),
#        reverse (finish times strictly decrease: every pair is an overtake, the largest answer),
#        ties (paces chosen so that many riders finish at the same second: catching at the line),
#        close (later riders are a little faster per km, but often not enough to make up the gap),
#        level (every rider reaches the finish at the same second, so the answer is 0; g must be a
#        multiple of D).
import random
import sys

args = sys.stdin.readline().split()
seed, n, g, dist, lo, hi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
p = []
if mode == "reverse":
    # f_k = k * g + D * p_k must strictly fall: D * (p_k - p_{k+1}) > g.
    step = g // dist + 1
    start = min(hi, lo + step * (n - 1))
    assert start - step * (n - 1) >= lo
    p = [start - step * k for k in range(n)]
elif mode == "down":
    for k in range(n):
        base = hi - (hi - lo) * k // max(1, n - 1)
        p.append(max(lo, min(hi, base + rng.randint(-(hi - lo) // 20 - 1, (hi - lo) // 20 + 1))))
elif mode == "ties":
    # Finish time T + small noise in steps of the gap, so equal finishes are common.
    # f_k = k * g + D * p_k = T  =>  p_k = (T - k * g) / D, needs D | (T - k * g).
    T = dist * hi
    for k in range(n):
        target = T - rng.randint(0, 3) * g * dist
        num = target - k * g
        if num % dist == 0 and lo <= num // dist <= hi:
            p.append(num // dist)
        else:
            p.append(rng.randint(lo, hi))
elif mode == "level":
    step = g // dist
    assert g % dist == 0 and hi - step * (n - 1) >= lo
    p = [hi - step * k for k in range(n)]
elif mode == "close":
    for k in range(n):
        p.append(rng.randint(lo, hi))
    p.sort(reverse=True)
    for k in range(0, n - 1, 2):
        # neighbours differ by about g / D: sometimes just catching, sometimes not
        p[k + 1] = max(lo, p[k] - rng.choice([g // dist, g // dist + 1, max(0, g // dist - 1)]))
else:
    p = [rng.randint(lo, hi) for _ in range(n)]
print(n, g, dist)
print(" ".join(map(str, p)))
