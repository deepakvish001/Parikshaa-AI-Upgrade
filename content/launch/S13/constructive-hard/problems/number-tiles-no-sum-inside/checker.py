import sys


def no(why):
    print(why)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, k = data[:2]
tiles = set(data[2:])
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if not out:
    no("the output is empty")
size, chosen = out[0], out[1:]
if len(chosen) != size:
    no(f"expected {size} numbers, got {len(chosen)}")
have = set(chosen)
if len(have) != size:
    no("a tile is chosen twice")
if not have <= tiles:
    no("a chosen number is not on any tile")
if size * (k + 1) < n:
    no(f"{size} tiles are fewer than n / (k + 1)")
chosen.sort()
top = chosen[-1]
pairs = set()
for i, x in enumerate(chosen):
    for y in chosen[i:]:
        if x + y > top:
            break
        pairs.add(x + y)
if k == 2:
    if pairs & have:
        no("a chosen tile is the sum of 2 chosen tiles")
else:
    for i, z in enumerate(chosen):
        for x in chosen[:i]:
            if z - x in pairs:
                no("a chosen tile is the sum of 3 chosen tiles")
