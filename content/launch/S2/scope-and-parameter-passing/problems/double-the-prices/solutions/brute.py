import sys

# Brute force: build a brand-new list of doubled prices and print that one.
# Correct output, but it never changes the shop's list itself.
data = sys.stdin.read().split()
n = int(data[0])
prices = [int(x) for x in data[1:1 + n]]
doubled = []
for p in prices:
    doubled.append(p + p)
print(" ".join(map(str, doubled)))
