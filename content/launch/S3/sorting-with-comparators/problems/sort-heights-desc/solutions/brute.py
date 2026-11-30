import sys

# Plainly correct, O(n^2): selection sort. Find the largest value left, print it, take it out.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
res = []
while a:
    j = 0
    for i in range(1, len(a)):
        if a[i] > a[j]:
            j = i
    res.append(a.pop(j))
print(" ".join(map(str, res)))
