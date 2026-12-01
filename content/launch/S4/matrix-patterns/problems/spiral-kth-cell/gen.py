# Args: seed n m kmode [maxc]. Prints one test: "n m k", then n rows of m crop codes.
# Size: n * m <= 2 * 10^5 cells of 1 or 2 digits, at most 3 bytes each, so about 600 KB at most.
# kmode:
#   rand  - k uniform in 1..n*m
#   first - k = 1
#   last  - k = n*m, the last cell the tractor visits
#   over  - k = n*m + 1, the tractor stops 1 cell short (answer -1)
#   big   - k = 10^9 (answer -1)
#   lastring - k inside the last (innermost) layer
#   <number> - that exact k
# maxc (default 99) is the largest crop code; codes are 1..maxc.
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, kmode = int(args[0]), int(args[1]), int(args[2]), args[3]
maxc = int(args[4]) if len(args) > 4 else 99
rng = random.Random(seed)
cells = n * m
if kmode == "rand":
    k = rng.randint(1, cells)
elif kmode == "first":
    k = 1
elif kmode == "last":
    k = cells
elif kmode == "over":
    k = cells + 1
elif kmode == "big":
    k = 10**9
elif kmode == "lastring":
    # Cells outside the innermost layer: layers 0..L-1 are full rings.
    L = (min(n, m) - 1) // 2
    outside = cells - (n - 2 * L) * (m - 2 * L)
    k = rng.randint(outside + 1, cells)
else:
    k = int(kmode)
print(n, m, k)
out = []
for _ in range(n):
    out.append(" ".join(str(rng.randint(1, maxc)) for _ in range(m)))
print("\n".join(out))
