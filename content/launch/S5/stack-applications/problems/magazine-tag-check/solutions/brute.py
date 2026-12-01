import sys

# Brute force without a stack: repeatedly delete a matching pair "<x> </x>" that stands next
# to each other, keeping each token's position. Each round removes one pair: O(m^2).
# The first mistake is found by running this on longer and longer prefixes.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []


def reduce(toks):
    # toks: list of (name, is_close). Returns the list left after deleting adjacent pairs.
    changed = True
    while changed:
        changed = False
        for i in range(len(toks) - 1):
            if not toks[i][1] and toks[i + 1][1] and toks[i][0] == toks[i + 1][0]:
                toks = toks[:i] + toks[i + 2:]
                changed = True
                break
    return toks


for _ in range(t):
    m = int(data[pos])
    raw = data[pos + 1:pos + 1 + m]
    pos += 1 + m
    toks = [(x[2:-1], True) if x[1] == "/" else (x[1:-1], False) for x in raw]
    ans = None
    for L in range(1, m + 1):
        left = reduce(toks[:L])
        if any(c for _, c in left):  # a closer that can never be matched
            ans = f"BAD {L}"
            break
    if ans is None:
        if reduce(toks):
            ans = f"BAD {m + 1}"
        else:
            d = best = 0
            for _, c in toks:
                d += -1 if c else 1
                best = max(best, d)
            ans = f"OK {best}"
    out.append(ans)
print("\n".join(out))
