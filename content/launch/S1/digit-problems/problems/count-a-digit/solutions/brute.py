# A different way: write n as text and compare each character with the digit d written as text.
import sys

data = sys.stdin.read().split()
text = data[0]
want = data[1]
count = 0
for ch in text:
    if ch == want:
        count = count + 1
print(count)
