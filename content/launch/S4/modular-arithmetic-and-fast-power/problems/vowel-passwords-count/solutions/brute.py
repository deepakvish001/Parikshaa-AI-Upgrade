import sys
from itertools import product

# Checks the formula itself: for small n it lists every password and counts the ones with a
# vowel (over a smaller alphabet would hide the 26 and 21, so it uses all 26 letters, n <= 3).
# For larger n it uses Python's built-in pow, a trusted independent modular power.
M = 1000000007
VOWELS = set("aeiou")
LETTERS = "abcdefghijklmnopqrstuvwxyz"
data = sys.stdin.read().split()
q = int(data[0])
out = []
for i in range(q):
    n = int(data[1 + i])
    if n <= 3:
        c = sum(1 for w in product(LETTERS, repeat=n) if VOWELS & set(w))
        out.append(str(c % M))
    else:
        out.append(str((pow(26, n, M) - pow(21, n, M)) % M))
print("\n".join(out))
