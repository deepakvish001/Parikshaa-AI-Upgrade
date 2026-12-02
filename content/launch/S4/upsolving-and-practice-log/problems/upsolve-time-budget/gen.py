# Args: seed n q tmode bmode. Prints one test: "n q", the n times (1..10^5 seconds), then the q
# budgets (1..10^11) on 1 line.
# Size note: the stated limits are n, q <= 2 * 10^5, but both at once with long numbers would be
# far over the 900 KB input cap. So the test with n = 2 * 10^5 uses 2-digit times (tmode small) and
# few budgets, the test with the most budgets (q = 8 * 10^4, since every answer line is up to
# about 10 bytes) has a small n and short budgets, and the largest timing tests have n = 6 * 10^4
# and q = 4 * 10^4.
# tmode (the times):
#   rand   - uniform in 1..10^5
#   small  - uniform in 1..99
#   big    - uniform in 90000..100000 (totals pass 2^31 - 1 quickly)
#   same   - every time equal
#   mixed  - mostly 1..3000, with 1 in 10 a long one in 50000..100000, in random order
#   front  - the longest times first, then short ones (catches taking the list in input order)
# bmode (the budgets):
#   rand   - uniform in 1..total + 1000
#   exact  - exactly a prefix total of the sorted times (catches < instead of <=)
#   minus  - a prefix total minus 1
#   huge   - at least the total of all times, up to 10^11
#   tiny   - below the shortest time (answer 0 0)
#   short  - uniform in 1..99999 (short numbers, for the test with many budgets)
#   mix    - a mix of exact, minus and rand
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
tmode = args[3] if len(args) > 3 else "rand"
bmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
V = 100000

if tmode == "rand":
    t = [rng.randint(1, V) for _ in range(n)]
elif tmode == "small":
    t = [rng.randint(1, 99) for _ in range(n)]
elif tmode == "big":
    t = [rng.randint(90000, V) for _ in range(n)]
elif tmode == "same":
    v = rng.randint(1, V)
    t = [v] * n
elif tmode == "mixed":
    t = [rng.randint(50000, V) if rng.random() < 0.1 else rng.randint(1, 3000) for _ in range(n)]
elif tmode == "front":
    k = max(1, n // 5)
    t = sorted((rng.randint(1, V) for _ in range(k)), reverse=True) + [rng.randint(1, 500) for _ in range(n - k)]
else:
    raise SystemExit("unknown tmode " + tmode)

s = sorted(t)
pre = [0]
for x in s:
    pre.append(pre[-1] + x)
total = pre[-1]


def budget(mode):
    if mode == "exact":
        return max(1, pre[rng.randint(1, n)])
    if mode == "minus":
        return max(1, pre[rng.randint(1, n)] - 1)
    if mode == "huge":
        return rng.randint(min(total, 10**11), 10**11)
    if mode == "tiny":
        return rng.randint(1, s[0]) if s[0] > 1 else 1
    if mode == "short":
        return rng.randint(1, 99999)
    if mode == "mix":
        return budget(rng.choice(("exact", "minus", "rand")))
    return rng.randint(1, min(10**11, total + 1000))


b = [budget(bmode) for _ in range(q)]
sys.stdout.write(f"{n} {q}\n" + " ".join(map(str, t)) + "\n" + " ".join(map(str, b)) + "\n")
