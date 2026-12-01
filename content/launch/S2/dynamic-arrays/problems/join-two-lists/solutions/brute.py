import sys

# Brute force: build a brand-new list, copying a and then b into it, and print that.
lines = sys.stdin.read().split("\n")
a = lines[1].split()
b = lines[3].split()
joined = []
for x in a:
    joined.append(x)
for x in b:
    joined.append(x)
print(len(joined))
print(" ".join(joined))
