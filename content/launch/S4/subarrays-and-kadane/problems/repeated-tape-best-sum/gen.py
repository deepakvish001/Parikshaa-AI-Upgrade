# Args: seed n k vmode. Prints one test: "n k", then the n values of the pattern.
# Every test fits the stated limits at once: 10^5 values of at most 7 bytes are under 700 KB.
# vmode (the pattern):
#   rand     - random in -10^4..10^4
#   digit    - random in -9..9
#   pos      - random in 1..10^4: 1 copy is worth more than 0
#   neg      - random in -10^4..-1: every strip loses money (the answer is the best single strip)
#   max      - every strip +10^4 (the largest answer: the whole roll, up to 10^18)
#   min      - every strip -10^4 (the most negative answer)
#   wrapneg  - good strips at both ends, a deep loss in the middle, 1 copy worth less than 0:
#              the best piece joins the end of one copy to the start of the next, once
#   wrappos  - like wrapneg, but 1 copy is worth a little more than 0: the best piece runs over
#              many copies
#   zerosum  - random values, then the last one fixed so 1 copy is worth exactly 0
#   mostlyneg- random in -10^4..10^4 shifted down, so 1 copy is worth less than 0 but has
#              positive stretches inside
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
V = 10**4

if vmode == "rand":
    v = [rng.randint(-V, V) for _ in range(n)]
elif vmode == "digit":
    v = [rng.randint(-9, 9) for _ in range(n)]
elif vmode == "pos":
    v = [rng.randint(1, V) for _ in range(n)]
elif vmode == "neg":
    v = [rng.randint(-V, -1) for _ in range(n)]
elif vmode == "max":
    v = [V] * n
elif vmode == "min":
    v = [-V] * n
elif vmode in ("wrapneg", "wrappos"):
    if n < 3:
        v = [rng.randint(1, V) for _ in range(n)]
    else:
        e = max(1, n // 4)
        v = [rng.randint(V // 2, V) for _ in range(e)]
        v += [rng.randint(-V, -1) for _ in range(n - 2 * e)]
        v += [rng.randint(V // 2, V) for _ in range(e)]
        # move the middle so that 1 copy is worth about -1 (wrapneg) or a little above 0 (wrappos)
        want = -rng.randint(1, 50) if vmode == "wrapneg" else rng.randint(1, 50)
        diff = sum(v) - want
        i = e
        while diff != 0 and i < n - e:
            step = max(-V - v[i], min(V - v[i], -diff))
            v[i] += step
            diff += step
            i += 1
elif vmode == "zerosum":
    v = [rng.randint(-V, V) for _ in range(n)]
    diff = sum(v)
    i = n - 1
    while diff != 0 and i >= 0:
        step = max(-V - v[i], min(V - v[i], -diff))
        v[i] += step
        diff += step
        i -= 1
elif vmode == "mostlyneg":
    v = [rng.randint(-V, V // 2) for _ in range(n)]
    i = 0
    while sum(v) >= 0:
        v[i % n] = -V
        i += 1
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, v)) + "\n")
