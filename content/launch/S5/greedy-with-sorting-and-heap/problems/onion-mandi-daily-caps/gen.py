# Args: seed t n maxp maxc [mode]. Prints one test file with t seasons.
# n = 0 picks a random n in 1..6 per season. Prices are in 1..maxp, caps in 1..maxc.
# Modes: random (default),
#        rise (prices mostly go up: buy early, sell late, caps limit how much),
#        wave (prices go up and down in waves: sales at a middle price must be undone later),
#        spike (low, middle, high triples with a big cap on the high day: undo tickets matter),
#        fall (prices only go down: the best is to do nothing),
#        bigcap (every cap near maxc: trading bag by bag is far too slow),
#        jackpot (cheap days first, dear days later, big caps: the profit is far past 2^31).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxp, maxc = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def clamp_p(x):
    return min(max(x, 1), maxp)


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 6)
    cap = [rng.randint(1, maxc) for _ in range(n)]
    if mode == "rise":
        p = sorted(rng.randint(1, maxp) for _ in range(n))
        for _ in range(n // 10):
            j = rng.randrange(n)
            p[j] = rng.randint(1, maxp)
    elif mode == "wave":
        p, cur, up = [], rng.randint(1, maxp), True
        for _ in range(n):
            step = rng.randint(0, max(1, maxp // 8))
            cur = clamp_p(cur + step if up else cur - step)
            if rng.random() < 0.15:
                up = not up
            p.append(cur)
    elif mode == "spike":
        p = []
        while len(p) < n:
            low = rng.randint(1, max(1, maxp // 3))
            mid = rng.randint(low, max(low, 2 * maxp // 3))
            high = rng.randint(mid, maxp)
            p += [low, mid, high]
        p = p[:n]
        for j in range(n):
            cap[j] = rng.randint(1, max(1, maxc // 3)) if j % 3 != 2 else rng.randint(max(1, maxc // 2), maxc)
    elif mode == "fall":
        p = sorted((rng.randint(1, maxp) for _ in range(n)), reverse=True)
    elif mode == "bigcap":
        p = [rng.randint(1, maxp) for _ in range(n)]
        cap = [rng.randint(maxc * 9 // 10, maxc) for _ in range(n)]
    elif mode == "jackpot":
        half = n // 2
        p = [rng.randint(1, max(1, maxp // 100)) for _ in range(half)]
        p += [rng.randint(max(1, maxp * 9 // 10), maxp) for _ in range(n - half)]
        cap = [rng.randint(max(1, maxc * 9 // 10), maxc) for _ in range(n)]
    else:
        p = [rng.randint(1, maxp) for _ in range(n)]
    lines.append(str(n))
    lines.append(" ".join(map(str, p)))
    lines.append(" ".join(map(str, cap)))
print("\n".join(lines))
