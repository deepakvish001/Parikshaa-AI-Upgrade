# Treats the token as text: adds the characters as digits and reads the text backwards.
import sys

text = sys.stdin.read().split()[0]
total = 0
for ch in text:
    total += ord(ch) - ord("0")
backwards = text[::-1]
print(total, int(backwards))   # int() drops zeros in front, like the board
