import sys

# Plainly correct, the slow way: walk with an index and erase each multiple of d on the spot.
# After an erase the next item slides into position i, so i moves on only when we keep an
# item. Every del shifts the rest of the list: O(n^2) in the worst case, small tests only.
data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
removed = 0
i = 0
while i < len(a):
    if a[i] % d == 0:
        del a[i]
        removed += 1
    else:
        i += 1
print(removed)
print(" ".join(map(str, a)) if a else "EMPTY")
for i in range(len(a)):
    if a[i] % 2 == 0:
        a[i] = a[i] * 2
print(" ".join(map(str, a)) if a else "EMPTY")
