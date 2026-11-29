import sys


# Wrong: "even positions" read as "even box numbers". It adds boxes 0, 2, 4, ..., which are
# positions 1, 3, 5, ...: Ravi's orders instead of Anu's.
def sum_at_even_positions(a):
    total = 0
    for i in range(0, len(a), 2):
        total += a[i]
    return total


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(sum_at_even_positions(a))
