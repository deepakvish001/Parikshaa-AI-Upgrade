# Args: seed n L layout vlo vhi [bigs]. Prints one test with n runners.
# The chain from runner 1 has exactly L runners (1 <= L <= n); it ends at 0.
# layout: seq (1 -> 2 -> ... -> L -> 0), rev (1 -> n -> n-1 -> ... , L runners), random (random runners).
# The other runners point to 0 or to a runner that already reaches 0, so there is never a loop.
# kms are uniform in vlo..vhi; then `bigs` runners on the chain (the last one first) get kms near 10^9.
import random
import sys

args = sys.stdin.readline().split()
seed, n, L = map(int, args[:3])
layout = args[3]
vlo, vhi = int(args[4]), int(args[5])
bigs = int(args[6]) if len(args) > 6 else 0
rng = random.Random(seed)
assert 1 <= L <= n

if layout == "seq":
    chain = list(range(1, L + 1))
elif layout == "rev":
    chain = [1] + list(range(n, n - L + 1, -1))
else:
    others = list(range(2, n + 1))
    rng.shuffle(others)
    chain = [1] + others[:L - 1]

nx = [0] * (n + 1)
for k in range(L - 1):
    nx[chain[k]] = chain[k + 1]
nx[chain[-1]] = 0

on_chain = set(chain)
rest = [r for r in range(1, n + 1) if r not in on_chain]
rng.shuffle(rest)
done = list(chain)  # runners already known to reach 0
for r in rest:
    if rng.random() < 0.2:
        nx[r] = 0
    else:
        nx[r] = rng.choice(done)
    done.append(r)

v = [0] + [rng.randint(vlo, vhi) for _ in range(n)]
if bigs:
    picks = [chain[-1]] + rng.sample(chain, min(bigs, L))
    for r in picks[:max(bigs, 1)]:
        v[r] = rng.randint(10**9 - 1000, 10**9)

print(n)
print(" ".join(map(str, v[1:])))
print(" ".join(map(str, nx[1:])))
