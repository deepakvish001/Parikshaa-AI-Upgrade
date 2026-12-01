import sys

# Bug: from every start point it walks right while the height stays the same. O(n^2) when
# the stretches are long: about 5 * 10^9 steps when all 10^5 heights are equal.
data = sys.stdin.read().split()
n = int(data[0])
h = data[1:1 + n]
best_len, best_start = 0, 0
for i in range(n):
    j = i
    while j < n and h[j] == h[i]:
        j += 1
    if j - i > best_len:
        best_len, best_start = j - i, i
print(best_len, best_start + 1)
