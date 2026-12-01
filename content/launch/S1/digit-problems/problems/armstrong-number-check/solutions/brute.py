# A different way: write the number as text, so k is the length of the text, and use Python's ** for the power.
import sys

data = sys.stdin.read().split()
text = data[0]
k = len(text)
total = 0
for ch in text:
    total = total + int(ch) ** k
if total == int(text):
    print("YES")
else:
    print("NO")
