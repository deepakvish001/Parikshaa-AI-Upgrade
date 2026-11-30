import sys

# Bug: updates the best on score >= best, so when several dividers tie it keeps the LAST
# one, but the statement asks for the smallest p.
data = sys.stdin.buffer.read().split()
n, s = int(data[0]), data[1].decode()
ones_right = s.count("1")
zeros_left = 0
best, best_cut = -1, 0
for p in range(1, n):
    if s[p - 1] == "0":
        zeros_left += 1
    else:
        ones_right -= 1
    score = zeros_left + ones_right
    if score >= best:
        best, best_cut = score, p
print(best, best_cut)
