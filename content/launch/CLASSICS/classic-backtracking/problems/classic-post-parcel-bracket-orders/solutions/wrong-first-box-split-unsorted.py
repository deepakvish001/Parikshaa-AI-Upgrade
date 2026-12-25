import sys
from functools import lru_cache


@lru_cache(None)
def make(pairs, depth):
    if pairs == 0:
        return [""]
    if depth == 0:
        return []
    out = []
    for inside in range(pairs - 1, -1, -1):
        for a in make(inside, depth - 1):
            for b in make(pairs - 1 - inside, depth):
                out.append("(" + a + ")" + b)
    return out


n, d = map(int, sys.stdin.read().split())
print("\n".join(make(n, d)))
