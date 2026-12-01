# Args: seed n vmax [values] [range]. Prints one test: n day profits and the limits L R.
# values: random (in -vmax..vmax, default), pos (1..vmax), neg (-vmax..-1), zeros (all 0),
#         alt (+x, -x, +x, ...), big (vmax - 1000..vmax, so the prefix sums pass 2^31 fast),
#         few (only -vmax, 0 and vmax).
# range:  sub (default: L and R are the totals of two random stretches, so stretches with total exactly L or R exist),
#         point (L = R = the total of one random stretch), all (L = -10^15, R = 10^15: every stretch counts),
#         none (L and R far above every total: the answer is 0), neg (L and R both below 0).
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
values = args[3] if len(args) > 3 else "random"
rmode = args[4] if len(args) > 4 else "sub"
rng = random.Random(seed)

if values == "pos":
    a = [rng.randint(1, vmax) for _ in range(n)]
elif values == "neg":
    a = [-rng.randint(1, vmax) for _ in range(n)]
elif values == "zeros":
    a = [0] * n
elif values == "alt":
    x = rng.randint(1, vmax)
    a = [x if i % 2 == 0 else -x for i in range(n)]
elif values == "big":
    a = [rng.randint(max(1, vmax - 1000), vmax) for _ in range(n)]
elif values == "few":
    a = [rng.choice((-vmax, 0, vmax)) for _ in range(n)]
else:
    a = [rng.randint(-vmax, vmax) for _ in range(n)]

p = [0]
for x in a:
    p.append(p[-1] + x)


def stretch():
    l = rng.randint(0, n - 1)
    r = rng.randint(l, min(n - 1, l + rng.choice((0, 2, 10, n))))
    return p[r + 1] - p[l]


if rmode == "point":
    L = R = stretch()
elif rmode == "all":
    L, R = -10**15, 10**15
elif rmode == "none":
    L = max(p) - min(p) + 1
    R = L + rng.randint(0, 10**6)
elif rmode == "neg":
    L, R = sorted((-rng.randint(1, vmax * 3), -rng.randint(1, vmax * 3)))
else:
    L, R = sorted((stretch(), stretch()))
print(n, L, R)
print(" ".join(map(str, a)))
