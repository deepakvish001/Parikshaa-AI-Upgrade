# A different way: write each number as text and compare the text with its mirror image.
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
count = 0
for i in range(a, b + 1):
    s = str(i)
    if s == s[::-1]:
        count += 1
print(count)
