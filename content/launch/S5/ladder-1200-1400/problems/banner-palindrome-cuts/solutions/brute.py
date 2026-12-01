import sys

# Brute force: every set of cut points is a bitmask over the n - 1 gaps.
# Keep the cuttings where every piece is a palindrome, then sort them by piece lengths.
s = sys.stdin.read().split()[0]
n = len(s)
found = []
for mask in range(1 << (n - 1)):
    pieces, cur = [], s[0]
    for i in range(1, n):
        if mask >> (i - 1) & 1:
            pieces.append(cur)
            cur = s[i]
        else:
            cur += s[i]
    pieces.append(cur)
    if all(p == p[::-1] for p in pieces):
        found.append(pieces)
found.sort(key=lambda ps: [len(p) for p in ps])
print(len(found))
for ps in found:
    print(" ".join(ps))
