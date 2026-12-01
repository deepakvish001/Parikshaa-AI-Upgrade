import sys

# Bug: keeps one running maximum for the window and never lowers it when the left end moves past
# the tallest house. After a tall house leaves, the run is still priced by it and stays too short.
data = sys.stdin.buffer.read().split()
n, budget = int(data[0]), int(data[1])
h = [int(v) for v in data[2:2 + n]]
best_len, best_start = 0, 0
l = 0
mx = 0
for r in range(n):
    mx = max(mx, h[r])
    while l <= r and mx * (r - l + 1) > budget:
        l += 1
    if l > r:
        mx = 0
    if r - l + 1 > best_len:
        best_len, best_start = r - l + 1, l + 1
print(best_len, best_start)
