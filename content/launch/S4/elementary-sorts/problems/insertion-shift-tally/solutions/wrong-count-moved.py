import sys

# Bug: counts the stamps that moved to a new place (1 per insertion that shifted anything) instead of the single
# shifts. A stamp that slides past 3 others adds 1, not 3.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
moved = 0
for i in range(1, n):
    key = a[i]
    j = i - 1
    while j >= 0 and a[j] > key:
        a[j + 1] = a[j]
        j -= 1
    a[j + 1] = key
    if j + 1 != i:
        moved += 1
print(moved)
