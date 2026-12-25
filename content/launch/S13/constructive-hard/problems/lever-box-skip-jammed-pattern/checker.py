import sys


def no(why):
    print(why)
    sys.exit(1)


n, a, b, f = map(int, open(sys.argv[1]).read().split())
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
side = [bin(x).count("1") % 2 for x in (a, b, f)]
# parities take turns and the parity of f has one pattern less, so both ends need the other parity
exists = side[0] != side[2] and side[1] != side[2]
if out == [-1]:
    if exists:
        no("a test exists")
    sys.exit(0)
if len(out) != 2**n - 1:
    no(f"expected {2**n - 1} patterns, got {len(out)}")
if min(out) < 0 or max(out) >= 2**n:
    no("a pattern is out of range")
if f in out:
    no("the jammed pattern appears")
if len(set(out)) != len(out):
    no("a pattern appears twice")
if out[0] != a or out[-1] != b:
    no("the walk has the wrong start or end")
for i in range(1, len(out)):
    d = out[i] ^ out[i - 1]
    if d & (d - 1):
        no(f"step {i} flips more than one lever")
if not exists:
    no("this case was proven impossible")
