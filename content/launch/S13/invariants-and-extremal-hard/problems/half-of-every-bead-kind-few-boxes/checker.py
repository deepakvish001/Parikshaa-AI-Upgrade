import sys


def no(why):
    print(why)
    sys.exit(1)


data = [int(x) for x in open(sys.argv[1]).read().split()]
n, d = data[:2]
try:
    out = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if not out:
    no("the output is empty")
size, chosen = out[0], out[1:]
if len(chosen) != size:
    no(f"expected {size} box numbers after the first number, got {len(chosen)}")
if len(set(chosen)) != size:
    no("a box is chosen twice")
if chosen and (min(chosen) < 1 or max(chosen) > n):
    no("a box number is out of range")
if size > (n + d) // 2:
    no(f"{size} boxes do not fit in the van, it has room for {(n + d) // 2}")
for j in range(d):
    kind = data[2 + j::d]
    have, total = sum(kind[i - 1] for i in chosen), sum(kind)
    if 2 * have < total:
        no(f"the chosen boxes hold {have} of the {total} beads of kind {j + 1}, less than half")
