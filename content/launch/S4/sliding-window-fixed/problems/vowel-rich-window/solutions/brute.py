import sys

# Plainly correct: for every start p from 1 to n - k + 1, count the vowels of the k letters again.
data = sys.stdin.read().split()
s, k = data[0], int(data[1])
n = len(s)
best, start = -1, 0
for p in range(1, n - k + 2):
    c = sum(1 for ch in s[p - 1:p - 1 + k] if ch in "aeiou")
    if c > best:
        best, start = c, p
print(best, start)
