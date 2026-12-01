import sys

# Mistake: turns the pattern into a set of letters, so "dda" only asks for 1 d and 1 a.
# Repeated letters of the pattern are no longer needed, and the window it prints can be too short.
data = sys.stdin.read().split()
t, p = data[0], data[1]
n = len(t)
letters = set(p)
need = {x: 1 for x in letters}
missing = len(letters)
best_len, best_l, l = n + 1, 0, 0
for r in range(n):
    x = t[r]
    if need.get(x, 0) > 0:
        missing -= 1
    need[x] = need.get(x, 0) - 1
    while missing == 0:
        if r - l + 1 < best_len:
            best_len, best_l = r - l + 1, l
        y = t[l]
        need[y] += 1
        if need[y] > 0:
            missing += 1
        l += 1
print("NONE" if best_len > n else t[best_l:best_l + best_len])
