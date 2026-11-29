import sys

# Brute force: find each letter in the written-out alphabet and take the one after it,
# with an extra 'a' at the end so that 'z' has a next letter.
ALPHABET = "abcdefghijklmnopqrstuvwxyza"
s = sys.stdin.readline().strip()
res = ""
for c in s:
    res += ALPHABET[ALPHABET.index(c) + 1]
print(res)
