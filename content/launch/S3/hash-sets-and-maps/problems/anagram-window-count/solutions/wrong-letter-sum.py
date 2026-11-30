import sys

# Bug: a window "matches" when the sum of its letter codes equals the sum for p. That is a weak
# hash: "ad" and "bc" have the same sum but are not jumbles of each other.
data = sys.stdin.buffer.read().split()
s, p = data[0], data[1]
n, m = len(s), len(p)
want = sum(p)
total = 0
count, first = 0, -1
for r in range(n):
    total += s[r]
    if r >= m:
        total -= s[r - m]
    if r >= m - 1 and total == want:
        count += 1
        if first == -1:
            first = r - m + 2
print(count, first)
