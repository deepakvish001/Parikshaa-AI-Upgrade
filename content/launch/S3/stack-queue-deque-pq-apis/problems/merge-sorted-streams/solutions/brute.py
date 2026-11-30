import sys

# Plainly correct: put every value of every list into 1 list and sort it. Python ints never
# overflow, and sorted() is stable and exact.
data = sys.stdin.read().split()
m = int(data[0])
allv = []
p = 1
for _ in range(m):
    length = int(data[p])
    allv.extend(int(t) for t in data[p + 1:p + 1 + length])
    p += 1 + length
print(" ".join(map(str, sorted(allv))))
