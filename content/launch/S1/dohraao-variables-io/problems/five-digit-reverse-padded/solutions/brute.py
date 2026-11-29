# Treats the number as text: adds the digit characters one by one and reverses the text itself.
# The text keeps the zeros, so no padding is needed. A different, more literal way than / and %.
import sys

text = sys.stdin.read().split()[0]
total = 0
for ch in text:
    total += int(ch)
print(total)
print(text[::-1])
