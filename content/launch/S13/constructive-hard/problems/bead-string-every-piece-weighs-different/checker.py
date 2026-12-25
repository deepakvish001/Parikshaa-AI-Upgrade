import sys


def no(why):
    print(why)
    sys.exit(1)


n, b = map(int, open(sys.argv[1]).read().split())
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if len(out) != n:
    no(f"expected {n} integers, got {len(out)}")
for i, w in enumerate(out):
    if not b <= w <= b + 2 * n + 70:
        no(f"bead {i + 1} is outside the allowed range")
marks = [0]
for w in out:
    marks.append(marks[-1] + w)
seen = set()
for i in range(1, n + 1):
    end = marks[i]
    seen.update([end - x for x in marks[:i]])
    if len(seen) != i * (i + 1) // 2:
        no(f"a piece that ends at bead {i} has the same weight as another piece")
