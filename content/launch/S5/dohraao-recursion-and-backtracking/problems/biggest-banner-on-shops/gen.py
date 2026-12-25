# Args: seed n wmax hlo hhi [mode]. Prints one test: n shops with widths 1..wmax and heights hlo..hhi.
# Modes: random (default), up (heights rise left to right), down (heights fall), valley (high at both
#        ends, low in the middle), wide-low (some very wide shops with low awnings next to narrow
#        tall ones: growing towards the wider side goes wrong), equal (one height everywhere),
#        split (one tall narrow shop near the left end, a very low shop after it, and the best stretch
#        lies across the middle: growing outwards from the tallest shop never reaches it),
#        precise (every height is hhi and the total width is odd, so with an odd hhi the area is an
#        odd number past 2^53, which floating point cannot hold exactly).
import random
import sys

args = sys.stdin.readline().split()
seed, n, wmax, hlo, hhi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

w = [rng.randint(1, wmax) for _ in range(n)]
h = [rng.randint(hlo, hhi) for _ in range(n)]
if mode == "up":
    h.sort()
elif mode == "down":
    h.sort(reverse=True)
elif mode == "valley":
    h.sort()
    h = h[1::2][::-1] + h[0::2]
elif mode == "equal":
    h = [hhi] * n
elif mode == "split":
    h = [rng.randint((hlo + hhi) // 2, (hlo + hhi) // 2 + max(1, (hhi - hlo) // 100)) for _ in range(n)]
    for i in range(n // 10):
        h[i] = hlo
    h[n // 20] = hhi
    w[n // 20] = 1
    for i in range(9 * n // 10, n):
        h[i] = hlo
elif mode == "precise":
    w = [wmax] * n
    w[rng.randrange(n)] = wmax - 1
    if sum(w) % 2 == 0:
        w[0] -= 1
    h = [hhi] * n
elif mode == "wide-low":
    for i in range(n):
        if rng.random() < 0.3:
            w[i] = wmax
            h[i] = hlo
        else:
            w[i] = rng.randint(1, max(1, wmax // 10))
            h[i] = rng.randint((hlo + hhi) // 2, hhi)
print(n)
print(" ".join(map(str, w)))
print(" ".join(map(str, h)))
