# Args: seed n length vmax [mode]. Prints one test: n cards, a chain of `length` cards from s to 0.
# Modes: random (default: the chain visits random cards in random order),
#        rising (the chain visits cards in increasing order, with gaps, so "cur + 1" is wrong),
#        full (the chain visits all n cards; length is ignored).
# Cards off the chain point anywhere: to 0, into the chain, or to each other (loops allowed off the chain).
import random
import sys

args = sys.stdin.readline().split()
seed, n, length, vmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "full":
    length = n
length = max(1, min(length, n))

ids = list(range(1, n + 1))
if mode == "rising":
    chain = sorted(rng.sample(ids, length))
    if length >= 2 and chain == list(range(chain[0], chain[0] + length)) and chain[-1] < n:
        chain[-1] = n  # make a gap so the chain is not s, s + 1, ..., n
else:
    chain = rng.sample(ids, length)
nxt = [0] * (n + 1)
for a, b in zip(chain, chain[1:]):
    nxt[a] = b
nxt[chain[-1]] = 0
on = set(chain)
for i in ids:
    if i not in on:
        r = rng.random()
        if r < 0.2:
            nxt[i] = 0
        elif r < 0.6:
            nxt[i] = rng.choice(chain)
        else:
            j = rng.randint(1, n)
            nxt[i] = j if j != i else 0
val = [rng.randint(1, vmax) for _ in range(n)]
print(n, chain[0])
print(" ".join(map(str, val)))
print(" ".join(map(str, nxt[1:])))
