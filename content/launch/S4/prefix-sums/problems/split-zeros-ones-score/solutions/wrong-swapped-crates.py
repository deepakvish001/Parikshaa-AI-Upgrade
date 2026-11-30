import sys

# Bug: mixes up the crates. It counts ripe mangoes on the left and raw ones on the right,
# which scores the belt as if raw mangoes went to the market.
data = sys.stdin.buffer.read().split()
n, s = int(data[0]), data[1].decode()
zeros_right = s.count("0")
ones_left = 0
best, best_cut = -1, 0
for p in range(1, n):
    if s[p - 1] == "1":
        ones_left += 1
    else:
        zeros_right -= 1
    score = ones_left + zeros_right
    if score > best:
        best, best_cut = score, p
print(best, best_cut)
