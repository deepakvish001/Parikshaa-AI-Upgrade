import sys

# Brute force: for each word, build two filtered copies (only digits, only letters)
# and compare their lengths with the word.
DIGITS = "0123456789"
LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    w = data[1 + k]
    only_digits = "".join(c for c in w if c in DIGITS)
    only_letters = "".join(c for c in w if c in LETTERS)
    if only_digits == w:
        out.append("DIGITS")
    elif only_letters == w:
        out.append("LETTERS")
    else:
        out.append("MIXED")
print("\n".join(out))
