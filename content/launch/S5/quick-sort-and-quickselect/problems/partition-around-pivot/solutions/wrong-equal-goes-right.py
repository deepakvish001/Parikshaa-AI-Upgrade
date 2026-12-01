import sys

# Wrong: only two lists, "less than x" and "the rest". A card equal to x goes into the rest,
# in its old place among the bigger cards, so the x cards are not together in the middle.
# The sizes are counted separately and are right; only the order is wrong.
data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
less = [v for v in a if v < x]
rest = [v for v in a if v >= x]
eq = sum(1 for v in a if v == x)
print(" ".join(map(str, less + rest)))
print(len(less), eq, len(rest) - eq)
