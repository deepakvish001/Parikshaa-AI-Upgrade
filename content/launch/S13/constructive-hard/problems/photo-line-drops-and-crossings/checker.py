import sys


def no(why):
    print(why)
    sys.exit(1)


n, d, k = map(int, open(sys.argv[1]).read().split())
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")


def least(drops):
    # fewest crossed pairs: n - drops falling runs of nearly equal length
    q, z = divmod(drops, n - drops)
    return z * (q + 1) * (q + 2) // 2 + (n - drops - z) * q * (q + 1) // 2


exists = least(d) <= k <= n * (n - 1) // 2 - least(n - 1 - d)
if out == [-1]:
    if exists:
        no("a line exists")
    sys.exit(0)
if len(out) != n:
    no(f"expected {n} ranks, got {len(out)}")
if sorted(out) != list(range(1, n + 1)):
    no("the ranks are not the numbers 1 to n")
drops = sum(out[i] > out[i + 1] for i in range(n - 1))
if drops != d:
    no(f"the line has {drops} drops, not {d}")
tree = [0] * (n + 1)
crossed = 0
for x in reversed(out):
    i = x - 1
    while i:
        crossed += tree[i]
        i &= i - 1
    i = x
    while i <= n:
        tree[i] += 1
        i += i & -i
if crossed != k:
    no(f"the line has {crossed} crossed pairs, not {k}")
if not exists:
    no("a line was found although none should exist: the reference is wrong")
