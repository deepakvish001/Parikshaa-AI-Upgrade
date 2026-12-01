# Args: seed n k T [mode]. Prints one test. k = 0 picks k at random in 1..n.
# T = "r" picks the stop at random in the value range of the mode.
# Modes: random (-1.5 * 10^9..1.5 * 10^9), small (-20..20: many equal distances), same (every house at one spot:
#        all ties), far (the stop at one end, houses spread over the whole road: distances pass 2^31 - 1),
#        mirror (houses in pairs at T - x and T + x: ties on both sides of the stop).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
Targ = args[3]
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LIM = 1500000000
if k == 0:
    k = rng.randint(1, n)
lo, hi = (-20, 20) if mode == "small" else (-LIM, LIM)
T = rng.randint(lo, hi) if Targ == "r" else int(Targ)
if mode == "small":
    h = [rng.randint(-20, 20) for _ in range(n)]
elif mode == "same":
    x = rng.randint(-LIM, LIM)
    h = [x] * n
elif mode == "far":
    h = [rng.randint(-LIM, LIM) for _ in range(n)]
elif mode == "mirror":
    h = []
    while len(h) < n:
        x = rng.randint(0, 50)
        for y in (T - x, T + x):
            if len(h) < n and -LIM <= y <= LIM:
                h.append(y)
    rng.shuffle(h)
else:
    h = [rng.randint(-LIM, LIM) for _ in range(n)]
print(n, k, T)
print(" ".join(map(str, h)))
