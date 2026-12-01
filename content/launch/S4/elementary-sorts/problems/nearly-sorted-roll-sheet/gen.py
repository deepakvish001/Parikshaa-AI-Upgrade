# Args: seed n k maxv mode. Prints one test: "n k", then n distinct roll numbers, each at most
# k places away from its place in the sorted sheet.
# Size note: n = 10^5 roll numbers of up to 7 digits are at most 800 KB, under the 900 KB cap.
# Modes:
#   swaps    - start sorted, then many random swaps that keep every roll within k of its place
#   blockrev - every block of k + 1 rolls is reversed (many out-of-order pairs)
#   lastup   - in every block of k + 1, the last roll moves to the front (it moves exactly k places)
#   firstdown- in every block of k + 1, the first roll moves to the end (exactly k places down)
#   sorted   - already sorted (k may still be > 0)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "swaps"
rng = random.Random(seed)
base = sorted(rng.sample(range(1, maxv + 1), n))
a = list(range(n))  # a[i] = index of the roll in sorted order that sits at position i

if mode == "blockrev":
    for s in range(0, n, k + 1):
        a[s:s + k + 1] = a[s:s + k + 1][::-1]
elif mode == "lastup":
    for s in range(0, n, k + 1):
        blk = a[s:s + k + 1]
        a[s:s + k + 1] = blk[-1:] + blk[:-1]
elif mode == "firstdown":
    for s in range(0, n, k + 1):
        blk = a[s:s + k + 1]
        a[s:s + k + 1] = blk[1:] + blk[:1]
elif mode == "swaps" and k > 0:
    for _ in range(3 * n):
        i = rng.randrange(n)
        j = i + rng.randint(1, k)
        if j < n and abs(j - a[i]) <= k and abs(i - a[j]) <= k:
            a[i], a[j] = a[j], a[i]
print(n, k)
print(" ".join(str(base[x]) for x in a))
