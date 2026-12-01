import sys


# Wrong: the loop starts at index 1, as if box 0 were not a real day,
# so day 1's sales are never added.
def total_sales(a):
    total = 0
    for i in range(1, len(a)):
        total += a[i]
    return total


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(total_sales(a))
