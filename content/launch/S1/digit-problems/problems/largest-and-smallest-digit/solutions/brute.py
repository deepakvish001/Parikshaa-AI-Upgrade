# A different way: try every digit from 9 down to 0 and from 0 up to 9, and check if it is in the text of n.
import sys

data = sys.stdin.read().split()
text = data[0]
largest = -1
for x in range(9, -1, -1):
    if largest == -1 and str(x) in text:
        largest = x
smallest = -1
for x in range(0, 10):
    if smallest == -1 and str(x) in text:
        smallest = x
print(largest, smallest)
