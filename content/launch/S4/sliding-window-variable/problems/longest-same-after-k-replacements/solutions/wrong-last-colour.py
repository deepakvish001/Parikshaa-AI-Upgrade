import sys

# Mistake: uses the count of the bead just added, count[s[right]], as if it were the largest
# count in the window. When the newest bead is a minority colour, the window looks too costly
# and is cut down, so good windows (and their left beads) are lost.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
s = data[2].decode()
count = [0] * 26
left = best = 0
for right in range(n):
    c = ord(s[right]) - 65
    count[c] += 1
    while (right - left + 1) - count[c] > k:
        count[ord(s[left]) - 65] -= 1
        left += 1
    best = max(best, right - left + 1)
print(best)
