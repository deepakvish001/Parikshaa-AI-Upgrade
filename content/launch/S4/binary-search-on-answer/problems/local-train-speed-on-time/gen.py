# Args: seed n dmax mode [s]. Prints one test: "n H", then the n leg distances d[1..n].
# H is printed with exactly 2 digits after the point. Inside, it is Hc = 100 * H hundredths of an hour.
# Size note: n = 10^5 legs of up to 7 digits is about 800 KB, under the 900 KB cap, so the stated
# limits fit in one test.
# mode:
#   rand    - d random in 1..dmax; H = the trip time at a random speed plus a little slack
#   tight   - H = the trip time at speed s exactly (s random if not given): the answer sits on the line
#   slack   - H = n - 1 hours plus 0.01 to 0.30: the last leg has under 1 hour, the answer is large
#   imposs  - H at most n - 1 hours: no speed works, the answer is -1
#   one     - H = the trip time at speed 1 (or the cap): the answer is 1
#   equal   - every d is dmax; H tight at speed s
#   lastbig - the last leg is dmax, the others small; H = n - 1 + 0.01: the answer is 100 * dmax
#   exact   - n <= 1000: the answer is 50, H is met exactly, and float hours d / s add up to more than float H
#             (catches float time and int(float(H) * 100))
import random
import sys

args = sys.stdin.readline().split()
seed, n, dmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
sgiven = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
HMAX = 10**11   # H <= 10^9 hours


def trip(d, s):
    hours = sum((x + s - 1) // s for x in d[:-1])
    return 100 * hours + (100 * d[-1] + s - 1) // s


def pick_speed(d):
    if sgiven:
        return sgiven
    top = 100 * max(d)
    while True:
        s = int(round(top ** rng.random()))
        s = max(1, min(top, s))
        if trip(d, s) <= HMAX:
            return s


if mode == "equal":
    d = [dmax] * n
elif mode == "lastbig":
    d = [rng.randint(1, max(1, dmax // 100)) for _ in range(n - 1)] + [dmax]
elif mode == "exact":
    s = 50
    for _ in range(3000):
        d = [rng.randint(1, min(dmax, 4 * s)) for _ in range(n)]
        t = trip(d, s)
        if sum((x + s - 1) // s for x in d[:-1]) + d[-1] / s > float(f"{t // 100}.{t % 100:02d}"):
            break
else:
    d = [rng.randint(1, dmax) for _ in range(n)]

if mode in ("rand",):
    hc = trip(d, pick_speed(d)) + rng.randint(0, 99)
elif mode in ("tight", "equal"):
    hc = trip(d, pick_speed(d))
elif mode == "exact":
    hc = trip(d, 50)
elif mode == "slack":
    hc = 100 * (n - 1) + rng.randint(1, 30)
elif mode == "lastbig":
    hc = 100 * (n - 1) + 1
elif mode == "imposs":
    hc = max(1, 100 * (n - 1) - rng.randint(0, 150))
elif mode == "one":
    hc = trip(d, 1)
else:
    raise SystemExit("unknown mode " + mode)
hc = max(1, min(HMAX, hc))
sys.stdout.write(f"{n} {hc // 100}.{hc % 100:02d}\n" + " ".join(map(str, d)) + "\n")
