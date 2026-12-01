import sys

# Plainly correct: list the changes, and for every change count it again by scanning the whole list.
data = sys.stdin.read().split()
n = int(data[0])
b = [int(x) for x in data[1:1 + n]]
diffs = [b[i + 1] - b[i] for i in range(n - 1)]
best, best_cnt = None, 0
for d in diffs:
    c = sum(1 for e in diffs if e == d)
    if c > best_cnt or (c == best_cnt and d < best):
        best, best_cnt = d, c
print(best, best_cnt)
