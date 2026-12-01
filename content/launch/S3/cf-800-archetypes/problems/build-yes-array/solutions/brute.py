import sys

# Plainly correct search for small n: pick the amounts in increasing order, each larger
# than the one before; the last one must equal what is left. A branch is cut only when
# even the smallest possible next amounts (v, v+1, ...) would already exceed what is left.
sys.setrecursionlimit(10000)


def find(k, prev, rem):
    # k amounts still to choose, all > prev, adding up to exactly rem
    if k == 1:
        return [rem] if rem > prev else None
    v = prev + 1
    while v * k + k * (k - 1) // 2 <= rem:  # v + (v+1) + ... + (v+k-1) <= rem
        rest = find(k - 1, v, rem - v)
        if rest is not None:
            return [v] + rest
        v += 1
    return None


data = sys.stdin.read().split()
t = int(data[0])
lines = []
for k in range(t):
    n, s = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    got = find(n, 0, s)
    lines.append("-1" if got is None else " ".join(map(str, got)))
print("\n".join(lines))
