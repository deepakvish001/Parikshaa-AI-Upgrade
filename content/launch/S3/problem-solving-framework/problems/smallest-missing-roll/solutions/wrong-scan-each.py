import sys

# Bug: for each candidate 1, 2, 3, ... it scans the whole list again ("c in rolls" is O(n)).
# When every roll 1..n is present that is about n^2 / 2 = 5 * 10^9 comparisons for n = 10^5.
data = sys.stdin.read().split()
n = int(data[0])
rolls = [int(x) for x in data[1:1 + n]]
c = 1
while c in rolls:
    c += 1
print(c)
