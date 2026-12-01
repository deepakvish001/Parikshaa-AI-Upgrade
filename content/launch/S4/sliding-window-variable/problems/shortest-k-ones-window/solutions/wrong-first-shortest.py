import sys

# Mistake: keeps the first stretch of the shortest length and never compares stretches of
# equal length, so it prints the leftmost shortest stretch, not the smallest one.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = data[2]
ones, l, best_len, best_l = 0, 0, n + 1, 0
for r in range(n):
    if s[r] == "1":
        ones += 1
    while ones > k:
        if s[l] == "1":
            ones -= 1
        l += 1
    while l <= r and s[l] == "0":
        l += 1
    if ones == k and s[r] == "1" and r - l + 1 < best_len:
        best_len, best_l = r - l + 1, l
print("NONE" if best_len > n else s[best_l:best_l + best_len])
