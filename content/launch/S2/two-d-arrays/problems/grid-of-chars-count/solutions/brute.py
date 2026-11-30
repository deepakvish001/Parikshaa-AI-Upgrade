import sys

# Brute force: for each letter from a to z, walk the whole grid and count it. 26 walks.
data = sys.stdin.read().split()
n = int(data[0])
g = data[2:2 + n]
best_letter, best_count = "a", -1
for k in range(26):
    letter = chr(ord("a") + k)
    total = 0
    for row in g:
        for ch in row:
            if ch == letter:
                total += 1
    if total > best_count:
        best_letter, best_count = letter, total
print(best_letter, best_count)
