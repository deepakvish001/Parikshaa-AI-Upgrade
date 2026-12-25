import sys


def no(why):
    print(why)
    sys.exit(1)


g = [int(x) for x in open(sys.argv[1]).read().split()]
n = g[0]
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
best = 2 * n if n % 4 < 2 else 2 * n + 1
if not out:
    no("the output is empty")
length, shelf = out[0], out[1:]
if len(shelf) != length:
    no(f"the length is {length}, but {len(shelf)} places are printed")
places = [[] for _ in range(n + 1)]
for at, v in enumerate(shelf):
    if not 0 <= v <= n:
        no(f"there is no pair {v}")
    if v:
        places[v].append(at)
for i in range(1, n + 1):
    if len(places[i]) != 2:
        no(f"pair {i} has {len(places[i])} toys on the shelf")
    if places[i][1] - places[i][0] != g[i]:
        no(f"the toys of pair {i} are {places[i][1] - places[i][0]} places apart, not {g[i]}")
if length < best:
    no(f"length {length} is below the proven smallest {best}: the reference is wrong")
if length > best:
    no(f"length {length} is not the smallest, {best} is enough")
