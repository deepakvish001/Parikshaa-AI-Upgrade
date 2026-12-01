# Args: seed n total q lo hi [mode]. Prints one test: n shelves holding `total` items in lo..hi,
# then q queries "s p".
# Modes: random (default), wide (one shelf holds about half of all items, and many queries ask it for
#        p above 1000), empty (about half the shelves are empty), edge (queries ask p = k_s, k_s + 1 and 1).
# Queries in random mode: about half ask a real item, the rest ask p = k_s + 1 or a random p up to 10^5.
import random
import sys

args = sys.stdin.readline().split()
seed, n, total, q, lo, hi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
counts = [0] * n
if mode == "wide":
    w = rng.randrange(n - 1) if n > 1 else 0
    counts[w] = total // 2
    left = total - counts[w]
    open_shelves = list(range(n))
else:
    left = total
    open_shelves = [i for i in range(n) if mode != "empty" or rng.random() < 0.5] or [0]
while left > 0:
    counts[rng.choice(open_shelves)] += 1
    left -= 1
shelves = [[rng.randint(lo, hi) for _ in range(c)] for c in counts]
queries = []
for _ in range(q):
    if mode == "wide" and rng.random() < 0.6:
        s = counts.index(max(counts))
    else:
        s = rng.randrange(n)
    k = counts[s]
    r = rng.random()
    if mode == "edge":
        p = rng.choice([max(k, 1), k + 1, 1])
    elif mode == "wide" and s == counts.index(max(counts)) and k > 1000:
        p = rng.randint(1001, k + 1)
    elif r < 0.5 and k > 0:
        p = rng.randint(1, k)
    elif r < 0.75:
        p = k + 1
    else:
        p = rng.randint(1, 100000)
    queries.append((s + 1, min(p, 100000)))
out = [str(n)]
for sh in shelves:
    out.append(" ".join(map(str, [len(sh)] + sh)))
out.append(str(q))
for s, p in queries:
    out.append(f"{s} {p}")
print("\n".join(out))
