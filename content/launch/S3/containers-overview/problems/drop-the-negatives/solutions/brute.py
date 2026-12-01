import sys

# Plainly correct, O(n^2): while the list still has a negative number, find the first one
# and delete it, then search again from the start.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
removed = 0
while True:
    j = next((i for i, x in enumerate(a) if x < 0), -1)
    if j < 0:
        break
    del a[j]
    removed += 1
print(" ".join(map(str, a)) if a else "NONE")
print(removed)
