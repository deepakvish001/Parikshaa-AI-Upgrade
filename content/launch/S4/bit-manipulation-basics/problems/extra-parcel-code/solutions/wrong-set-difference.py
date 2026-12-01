import sys

# Mistake: takes the set difference "evening codes that are not in the morning list". When the
# extra parcel has a code that already appears in the morning list, the difference is empty
# and pop() crashes with KeyError.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = set(data[1:1 + n])
b = set(data[1 + n:2 + 2 * n])
print(int((b - a).pop()))
