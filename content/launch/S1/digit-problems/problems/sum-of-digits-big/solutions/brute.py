# A different way: write the number as text and add the value of each character.
import sys

data = sys.stdin.read().split()
text = data[0]
total = 0
for ch in text:
    total = total + int(ch)
print(total)
