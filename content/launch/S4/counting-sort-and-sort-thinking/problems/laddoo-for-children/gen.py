# Args: seed n m hmode smode V. Prints one test: "n m", the n hunger levels, then the m laddoo sizes.
# Size note: the stated limits are n, m <= 2 * 10^5 and values <= 10^9, but 4 * 10^5 numbers of
# 11 bytes would be far over the 900 KB input cap. So the tests with n = m = 2 * 10^5 use 1-digit
# values (V = 9) and the tests with values near 10^9 stop at 4 * 10^4 children and 4 * 10^4 laddoos.
# hmode (the hunger levels, in 1..V):
#   rand  - uniform in 1..V
#   low   - uniform in 1..V // 3 (easy to feed)
#   high  - uniform in V - V // 3 .. V (hard to feed)
#   const - every child has the same random hunger
#   digits - values with very different digit counts (catches sorting as text); also an smode
#   giant - like rand, but about 1 child in 20 has hunger V while no laddoo reaches V
#           (catches stopping at the first child who cannot be fed)
# smode (the laddoo sizes, in 1..V; giant keeps every size below V):
#   rand  - uniform in 1..V
#   low   - uniform in 1..V // 3
#   high  - uniform in V - V // 3 .. V
#   const - every laddoo has the same random size
#   junk  - half the laddoos are size 1, the rest uniform (catches pairing child i with laddoo i)
#   match - the hunger levels themselves, shuffled, cut or padded to m (size = hunger catches >)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
hmode = args[3] if len(args) > 3 else "rand"
smode = args[4] if len(args) > 4 else "rand"
V = int(args[5]) if len(args) > 5 else 10**9
rng = random.Random(seed)
top = V - 1 if hmode == "giant" and V > 1 else V


def values(mode, k, hi):
    if mode == "rand":
        return [rng.randint(1, hi) for _ in range(k)]
    if mode == "low":
        return [rng.randint(1, max(1, hi // 3)) for _ in range(k)]
    if mode == "high":
        return [rng.randint(max(1, hi - hi // 3), hi) for _ in range(k)]
    if mode == "const":
        c = rng.randint(1, hi)
        return [c] * k
    if mode == "digits":
        return [rng.randint(1, min(hi, 10 ** rng.randint(1, len(str(hi))))) for _ in range(k)]
    raise SystemExit("unknown mode " + mode)


if hmode == "giant":
    h = [V if rng.randint(1, 20) == 1 else rng.randint(1, max(1, V - 1)) for _ in range(n)]
else:
    h = values(hmode, n, V)

if smode == "junk":
    s = [1 if rng.random() < 0.5 else rng.randint(1, top) for _ in range(m)]
elif smode == "match":
    s = [h[i % n] for i in range(m)]
    s = [min(v, top) for v in s]
    rng.shuffle(s)
else:
    s = values(smode, m, top)
sys.stdout.write(f"{n} {m}\n" + " ".join(map(str, h)) + "\n" + " ".join(map(str, s)) + "\n")
