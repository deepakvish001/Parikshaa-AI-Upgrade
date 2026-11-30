import itertools
import sys

# Brute force: try every palindrome of the same length whose letters come from the word, in
# dictionary order (a palindrome is fixed by its first half, and the halves are tried in order).
# Count the positions where it differs from the word, and keep the first one with the fewest.
# Only for short words: k different letters give k^(n / 2) palindromes.


def solve(w):
    n = len(w)
    letters = sorted(set(w))
    best = None
    for half in itertools.product(letters, repeat=(n + 1) // 2):
        p = list(half) + list(half[: n // 2])[::-1]
        diff = sum(1 for a, b in zip(p, w) if a != b)
        if best is None or diff < best[0]:
            best = (diff, "".join(p))
    return str(best[0]) + " " + best[1]


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(solve(data[1 + k]) for k in range(t)))
