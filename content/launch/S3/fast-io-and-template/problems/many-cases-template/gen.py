# Args: seed t total kinds cmax shape. Prints one input: t, then t garlands (n, then n kinds).
#   total - the sum of all n (at least t, at most 2 * 10^5)
#   kinds - how many different flower kinds are used; 1 makes every flower the same kind
#   cmax  - the kinds are taken from 1..cmax (at most 10^6); the same kinds are used by every
#           garland, so a program that forgets to reset between garlands is caught
#   shape - "even": every garland has about total / t flowers; "rand": random sizes;
#           "one": 1 garland gets total - (t - 1) flowers and the others 1 each
import random
import sys

args = sys.stdin.readline().split()
seed, t, total, kinds, cmax = (int(a) for a in args[:5])
shape = args[5]
rng = random.Random(seed)
assert 1 <= t <= total <= 200000 and 1 <= kinds <= cmax <= 10**6
pool = rng.sample(range(1, cmax + 1), kinds) if kinds < cmax else list(range(1, cmax + 1))
if cmax == 10**6 and kinds > 1:
    pool[0] = 10**6           # make sure the largest kind appears

if shape == "even":
    sizes = [total // t + (1 if i < total % t else 0) for i in range(t)]
elif shape == "one":
    sizes = [total - (t - 1)] + [1] * (t - 1)
else:
    cuts = sorted(rng.sample(range(1, total), t - 1)) if t > 1 else []
    sizes = [b - a for a, b in zip([0] + cuts, cuts + [total])]
rng.shuffle(sizes)
out = [str(t)]
for n in sizes:
    out.append(str(n))
    out.append(" ".join(str(rng.choice(pool)) for _ in range(n)))
sys.stdout.write("\n".join(out) + "\n")
