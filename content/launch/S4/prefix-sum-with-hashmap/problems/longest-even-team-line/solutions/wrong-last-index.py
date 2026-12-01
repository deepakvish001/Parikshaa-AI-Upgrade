import sys

# Mistake: first[bal] = i on every position, so the map keeps the LAST index of each balance.
# Groups then start as late as possible, and the longest even group is missed.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
first = {0: -1}
bal = 0
best, start = 0, 0
for i in range(n):
    bal += 1 if s[i] == "B" else -1
    if bal in first and i - first[bal] > best:
        best, start = i - first[bal], first[bal] + 2
    first[bal] = i
print(best, start)
