import sys

# Brute force: start a block at every hour, walk forward while the reading stays the same,
# and keep the longest block found. Strict > keeps the first block on a tie.
data = sys.stdin.read().split()
n = int(data[0])
level = [int(x) for x in data[1:1 + n]]
best_len, best_val = 0, None
for start in range(n):
    end = start
    while end + 1 < n and level[end + 1] == level[start]:
        end += 1
    length = end - start + 1
    if length > best_len:
        best_len, best_val = length, level[start]
print(best_len, best_val)
