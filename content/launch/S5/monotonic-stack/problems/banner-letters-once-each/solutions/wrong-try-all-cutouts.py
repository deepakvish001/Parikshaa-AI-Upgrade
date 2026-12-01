import sys
from itertools import combinations


def stall_code(s):
    # Tries every way to keep exactly one copy of each letter: correct, but the number of ways to choose
    # positions grows exponentially with the length of the banner.
    k = len(set(s))
    best = None
    for pos in combinations(range(len(s)), k):
        w = "".join(s[p] for p in pos)
        if len(set(w)) == k and (best is None or w < best):
            best = w
    return best


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(stall_code(data[1 + q]) for q in range(t)))
