import sys


def no(why):
    print(why)
    sys.exit(1)


k, a, d = map(int, open(sys.argv[1]).read().split())
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
n = 2 * k * k
if len(out) != n:
    no(f"expected {n} weights, got {len(out)}")
if sorted(out) != [a + d * i for i in range(n)]:
    no("the weights are not exactly the given tops, each one once")
weight = sum(out) // k
spin = sum(x * x for x in out) // k
for c in range(k):
    crate = out[2 * k * c:2 * k * (c + 1)]
    if sum(crate) != weight:
        no(f"crate {c + 1} has a different total weight")
    if sum(x * x for x in crate) != spin:
        no(f"crate {c + 1} has a different total spin")
