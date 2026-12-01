# Args: seed n maxv mode [r]. Prints one test: n, then g[1..n] (fuel at each pump), then
# c[1..n] (fuel for the road to the next pump).
# Size note: the statement allows n up to 2 * 10^5 and values up to 10^9, but 2 lines of 2 * 10^5
# values of 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 9
# (2 bytes per value, about 800 KB), and the tests with values up to 10^9 use n up to 3 * 10^4.
# Modes:
#   random   - g and c uniform in 0..maxv (the circle may or may not be possible)
#   feasible - like random, then fuel is added to random pumps until the total is enough
#   tight    - feasible, then fuel is removed until the total given equals the total used exactly
#   short    - tight, then 1 litre is removed: the total is 1 short, so the answer is -1
#   late     - tight, then the circle is turned so that the answer is near the end (r pumps before it)
#   equal    - g[i] = c[i] at every pump: every start works, the tank is always empty, the answer is 1
#   zeros    - tight blocks "+x, -x": the tank is exactly 0 at many pumps and the answer is 1
#   overflow - the first half of the pumps have g = maxv, c = 0, the second half g = 0, c = maxv:
#              the tank climbs to n / 2 * maxv (past 2^31 when maxv = 10^9) and the answer is 1
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
r = int(args[4]) if len(args) > 4 else 1
rng = random.Random(seed)


def answer(g, c):
    start, tank, total = 1, 0, 0
    for i in range(n):
        d = g[i] - c[i]
        total += d
        tank += d
        if tank < 0:
            start, tank = i + 2, 0
    return start if total >= 0 else -1


def make_feasible(g, c):
    deficit = sum(c) - sum(g)
    while deficit > 0:
        i = rng.randrange(n)
        inc = min(deficit, maxv - g[i])
        g[i] += inc
        deficit -= inc


def make_tight(g, c):
    make_feasible(g, c)
    surplus = sum(g) - sum(c)
    while surplus > 0:
        i = rng.randrange(n)
        dec = min(surplus, g[i])
        g[i] -= dec
        surplus -= dec


g = [rng.randint(0, maxv) for _ in range(n)]
c = [rng.randint(0, maxv) for _ in range(n)]
if mode == "feasible":
    make_feasible(g, c)
elif mode == "tight":
    make_tight(g, c)
elif mode == "short":
    make_tight(g, c)
    i = rng.choice([k for k in range(n) if g[k] > 0]) if any(g) else None
    if i is None:
        c[0] = max(c[0], 1)
    else:
        g[i] -= 1
elif mode == "late":
    make_tight(g, c)
    s = answer(g, c) - 1
    shift = (s - (n - 1 - min(r, n - 1))) % n
    g = g[shift:] + g[:shift]
    c = c[shift:] + c[:shift]
elif mode == "equal":
    c = g[:]
elif mode == "zeros":
    g, c = [], []
    while len(g) < n:
        x = rng.randint(1, maxv)
        if len(g) + 2 <= n:
            g += [x, 0]
            c += [0, x]
        else:
            g.append(x)
            c.append(x)
elif mode == "overflow":
    h = n // 2
    g = [maxv] * h + [0] * (n - h)
    c = [0] * h + [maxv] * (n - h)
print(n)
print(" ".join(map(str, g)))
print(" ".join(map(str, c)))
