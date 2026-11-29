# Walks the multiples of k instead: k, 2k, 3k, ... up to b, and counts the ones that are at least a.
# A different path to the same count, so it is a fair check of the main loop.
import sys

data = sys.stdin.read().split()
a, b, k = int(data[0]), int(data[1]), int(data[2])
count = 0
m = k
while m <= b:
    if m >= a:
        count += 1
    m += k
print(count)
