# Args: seed t rlo rhi [mode] [lo] [hi]. Prints one test: t triangles, each with r in rlo..rhi rows.
# Digits are uniform in lo..hi (default 0..9).
# Modes: hit (default: S is the sum of a random path, so the answer is at least 1),
#        common (S is the most common path sum, so the answer is big), miss (S is a random value
#        0..200, often with answer 0), lastrow (S is a path sum, and the last row gets big digits:
#        a solution that forgets the last row is caught), over (S is a low path sum, so many paths
#        go above it: a solution that counts sum >= S is caught).
import random
import sys
from collections import Counter

args = sys.stdin.readline().split()
seed, t, rlo, rhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "hit"
lo = int(args[5]) if len(args) > 5 else 0
hi = int(args[6]) if len(args) > 6 else 9
rng = random.Random(seed)


def path_sums(tri):
    sums = [Counter({tri[0][0]: 1})]
    for row in range(1, len(tri)):
        cur = [Counter() for _ in range(row + 1)]
        for col, cnt in enumerate(sums):
            for s, k in cnt.items():
                cur[col][s + tri[row][col]] += k
                cur[col + 1][s + tri[row][col + 1]] += k
        sums = cur
    total = Counter()
    for c in sums:
        total.update(c)
    return total


out = [str(t)]
for _ in range(t):
    r = rng.randint(rlo, rhi)
    tri = [[rng.randint(lo, hi) for _ in range(i)] for i in range(1, r + 1)]
    if mode == "lastrow":
        tri[-1] = [rng.randint(5, 9) for _ in range(r)]
    sums = path_sums(tri)
    if mode == "common":
        s = max(sums.items(), key=lambda kv: (kv[1], -kv[0]))[0]
    elif mode == "miss":
        s = rng.randint(0, 200)
    elif mode == "over":
        keys = sorted(sums)
        s = keys[len(keys) // 4]
    else:
        col = 0
        s = tri[0][0]
        for row in range(1, r):
            col += rng.randint(0, 1)
            s += tri[row][col]
    out.append(f"{r} {s}")
    for row in tri:
        out.append(" ".join(map(str, row)))
print("\n".join(out))
