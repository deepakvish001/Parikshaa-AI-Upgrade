import sys


def no(why):
    print(why)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, m, q = data[:3]
pairs = [frozenset((data[3 + 2 * i], data[4 + 2 * i])) for i in range(m + q)]
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if len(out) != n:
    no(f"expected {n} members, got {len(out)}")
if sorted(out) != list(range(1, n + 1)):
    no("every member must sit exactly once")
friend = set(pairs[:m])
around = {frozenset((out[i - 1], out[i])) for i in range(n)}
for p in around:
    if p not in friend:
        no("neighbours who are not friends today: " + " ".join(map(str, sorted(p))))
for p in pairs[m:]:
    if p not in around:
        no("partners who do not sit side by side: " + " ".join(map(str, sorted(p))))
