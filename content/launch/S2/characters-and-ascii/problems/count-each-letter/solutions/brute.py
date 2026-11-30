import sys

# Brute force: for each of the 26 letters, walk the whole word and count it.
s = sys.stdin.readline().strip()
out = []
for letter in "abcdefghijklmnopqrstuvwxyz":
    k = 0
    for c in s:
        if c == letter:
            k += 1
    if k > 0:
        out.append(letter + " " + str(k))
print("\n".join(out))
