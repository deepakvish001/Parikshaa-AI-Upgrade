import sys

# The simplest check with no hashing at all: sort, then count each run of equal tags.
data = sys.stdin.read().split()
n = int(data[0])
a = sorted(int(x) for x in data[1:1 + n])
best, best_c = None, 0
i = 0
while i < n:
    j = i
    while j < n and a[j] == a[i]:
        j += 1
    if j - i > best_c:
        best, best_c = a[i], j - i
    i = j
print(best, best_c)
