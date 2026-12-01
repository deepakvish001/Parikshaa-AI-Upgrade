import sys

# Brute force: test every number twice, once against each kind, by building a list for each kind.
data = sys.stdin.read().split()
n = int(data[0])
nums = [int(x) for x in data[1:1 + n]]
evens = [x for x in nums if x % 2 == 0]
odds = [x for x in nums if x % 2 != 0]
print(len(evens), len(odds))
