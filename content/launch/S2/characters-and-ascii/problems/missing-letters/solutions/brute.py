import sys

# Brute force: for every letter of the alphabet, search the whole word for it.
s = sys.stdin.read().split()[0]
res = ""
for letter in "abcdefghijklmnopqrstuvwxyz":
    found = False
    for c in s:
        if c == letter:
            found = True
    if not found:
        res += letter
print(res if res else "NONE")
