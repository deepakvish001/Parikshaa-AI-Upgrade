# Reads n as text and walks over its characters one by one, from left to right.
# A different way from % 10 and // 10: no arithmetic on n at all.
import sys

text = sys.stdin.read().split()[0]
total = 0
for ch in text:
    d = ord(ch) - ord("0")
    if d in (0, 2, 4, 6, 8):
        total += d
print(total)
