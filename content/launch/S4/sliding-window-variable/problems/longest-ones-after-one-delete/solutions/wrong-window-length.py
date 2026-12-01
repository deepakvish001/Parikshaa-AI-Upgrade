import sys

# Bug: prints the length of the longest window with at most 1 missed day. It forgets that the
# struck-out day leaves the record, so every answer is 1 too big.
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = data[1].decode()
best = zeros = left = 0
for right in range(n):
    if s[right] == "0":
        zeros += 1
    while zeros > 1:
        if s[left] == "0":
            zeros -= 1
        left += 1
    best = max(best, right - left + 1)
print(best)
