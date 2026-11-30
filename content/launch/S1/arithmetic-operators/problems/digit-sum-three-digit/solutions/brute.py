# Reads the number as text and adds each character as a digit, the way you read a milestone aloud.
import sys

text = sys.stdin.read().split()[0]
total = 0
for ch in text:
    total += ord(ch) - ord("0")
print(total)
