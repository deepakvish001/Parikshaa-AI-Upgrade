import sys

# Plainly correct: try every set of different digits (2^10 sets). A set with digit sum s
# gives its smallest number by putting the smallest non-zero digit first, then the rest in
# increasing order. Keep the smallest number over all sets.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(1, t + 1):
    s = int(data[i])
    best = None
    for mask in range(1, 1 << 10):
        ds = [d for d in range(10) if mask >> d & 1]
        if sum(ds) != s:
            continue
        nz = [d for d in ds if d > 0]
        if not nz:
            continue
        first = nz[0]
        rest = sorted(ds)
        rest.remove(first)
        value = int(str(first) + "".join(map(str, rest)))
        if best is None or value < best:
            best = value
    out.append(str(best) if best is not None else "-1")
print("\n".join(out))
