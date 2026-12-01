import sys

# Plainly correct, O(n^2): first, for every misplaced jar, look further along the shelf for a jar
# it can simply trade places with (each one standing in the other's zone) and swap them: 1 swap,
# 2 jars home. When no such pair is left, every misplaced jar is part of a 3-way loop: swap each
# misplaced jar with any later jar of the type its place needs. The count is the minimum
# (checked against a breadth-first search over all shelves of up to 8 jars).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
want = sorted(a)   # want[i]: the type position i must hold
swaps = 0
for i in range(n):
    if a[i] != want[i]:
        for j in range(i + 1, n):
            if a[j] == want[i] and want[j] == a[i]:
                a[i], a[j] = a[j], a[i]
                swaps += 1
                break
for i in range(n):
    if a[i] != want[i]:
        for j in range(i + 1, n):
            if a[j] == want[i] and a[j] != want[j]:
                a[i], a[j] = a[j], a[i]
                swaps += 1
                break
print(swaps)
