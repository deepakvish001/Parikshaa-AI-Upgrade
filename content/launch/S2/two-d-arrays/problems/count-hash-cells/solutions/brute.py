import sys

# Brute force: count the trees of every row into a list, then try every row r and check that
# no row has more trees and no row before r has the same number.
data = sys.stdin.read().split()
n = int(data[0])
g = data[2:2 + n]
counts = []
for row in g:
    k = 0
    for ch in row:
        if ch == "#":
            k += 1
    counts.append(k)
total = 0
for k in counts:
    total += k
answer = -1
for r in range(n):
    ok = True
    for s in range(n):
        if counts[s] > counts[r] or (s < r and counts[s] == counts[r]):
            ok = False
    if ok:
        answer = r + 1
        break
print(total, answer)
