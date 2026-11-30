import sys

# Brute force: look each character up in written-out lists of digits and letters.
DIGITS = "0123456789"
LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
s = sys.stdin.readline().strip()
total = 0
count = 0
for c in s:
    if c in DIGITS:
        total += DIGITS.index(c)
    elif c in LETTERS:
        count += 1
print(total, count)
