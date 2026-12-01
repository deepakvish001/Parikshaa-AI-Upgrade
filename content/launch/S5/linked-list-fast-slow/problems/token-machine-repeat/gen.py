# Args: seed t mlo mhi [mode]. Prints one test: t machines (m, c, x0) with m in mlo..mhi.
# Every machine is simulated here, and the total of (first repeating press) over the test is kept
# at most 2 * 10^5, as the statement promises. Modes:
#   random  - c and x0 random in 0..m-1
#   tail    - only machines whose tail is at least twice the loop (mu >= 2 * lam, mu >= 2)
#   big     - m near 10^9 and x0 above 46340, so x * x passes 2^31 at once
#   long    - one or two known machines with sequences of about 10^5 to 2 * 10^5 tokens
import random
import sys

args = sys.stdin.readline().split()
seed, t, mlo, mhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
BUDGET = 200000

LONG = [
    (932095026, 395464843, 277409322),   # mu 17, lam 198288
    (977554114, 464450801, 433448781),   # mu 300, lam 108214
    (941124577, 676908434, 780532977),   # mu 81031, lam 24385
    (992764225, 930120152, 224643755),   # mu 3101, lam 92328
    (948877189, 509116261, 131900842),   # mu 37, lam 98670
]


def rho(m, c, x, limit):
    seen = {}
    i = 0
    while x not in seen:
        if i > limit:
            return None
        seen[x] = i
        i += 1
        x = (x * x + c) % m
    return seen[x], i - seen[x]


lines = []
used = 0
if mode == "long":
    picks = [LONG[seed % len(LONG)]]
    second = LONG[(seed + 1) % len(LONG)]
    for p in picks + [second]:
        mu, lam = rho(*p, 300000)
        if used + mu + lam <= BUDGET and len(lines) < t:
            lines.append(p)
            used += mu + lam
else:
    tries = 0
    while len(lines) < t and tries < 200000:
        tries += 1
        m = rng.randint(mlo, mhi)
        c = rng.randint(0, m - 1)
        x = rng.randint(0, m - 1)
        if mode == "big":
            x = rng.randint(min(46341, m - 1), m - 1)
        left = BUDGET - used - (t - len(lines) - 1)
        r = rho(m, c, x, min(left, 60000))
        if r is None:
            continue
        mu, lam = r
        if mu + lam > left:
            continue
        if mode == "tail" and not (mu >= 2 and mu >= 2 * lam):
            continue
        lines.append((m, c, x))
        used += mu + lam
print(len(lines))
for m, c, x in lines:
    print(m, c, x)
