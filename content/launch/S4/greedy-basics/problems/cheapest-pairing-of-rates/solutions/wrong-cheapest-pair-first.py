import sys

# Wrong greedy: "take the cheapest pair still possible, then repeat". The cheapest pair is
# always the smallest rate with the shortest route, so this pairs both lists in the same
# order, which is the most expensive pairing of all.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = sorted(int(x) for x in data[1:1 + n])
b = sorted(int(x) for x in data[1 + n:1 + 2 * n])
print(sum(x * y for x, y in zip(a, b)))
