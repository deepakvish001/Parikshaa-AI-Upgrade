# Args: seed q k pool maxlen ask mode. Prints one test: "q k", then q lines, each a tag of
# 1..maxlen lowercase letters (maxlen <= 8) or "?". pool is the number of different tags to
# draw from (at most 26^maxlen), ask is the percent of lines that are "?". The number of "?"
# lines is capped so that it times k is at most 5 * 10^4, and the last line is "?" if no
# other line is.
# Modes:
#   random - tags drawn evenly from the pool
#   zipf   - a few tags are much more popular than the rest
#   tie    - tags in turn, so many counts are equal (and pass 127 on big tests)
#   anti   - the first lines are all different tags, the rest are "?"
import itertools
import random
import sys

args = sys.stdin.readline().split()
seed, q, k, pool_n, maxlen, ask = (int(x) for x in args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"
pool_n = min(pool_n, 26 ** maxlen if maxlen < 4 else pool_n)
seen = set()
pool = []
while len(pool) < pool_n:
    t = "".join(rng.choice(letters) for _ in range(rng.randint(1, maxlen)))
    if t not in seen:
        seen.add(t)
        pool.append(t)
cap = 50000 // k
asks = 0
lines = []
cum = list(itertools.accumulate(1.0 / (i + 1) for i in range(len(pool))))
for i in range(q):
    if mode == "anti":
        want_ask = i >= len(pool) or i >= q // 2
    else:
        want_ask = rng.randrange(100) < ask
    if want_ask and asks < cap:
        lines.append("?")
        asks += 1
        continue
    if mode == "zipf":
        lines.append(rng.choices(pool, cum_weights=cum)[0])
    elif mode == "tie":
        lines.append(pool[i % len(pool)])
    elif mode == "anti":
        lines.append(pool[i % len(pool)])
    else:
        lines.append(rng.choice(pool))
if asks == 0:
    lines[-1] = "?"
print(q, k)
print("\n".join(lines))
