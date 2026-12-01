import sys

# Tempting wrong greedy: from the stone you stand on, always take the longest jump it allows.
# On 2 3 1 0 2 0 1 it goes 1 -> 3 -> 4 and is stuck on the 0 stone, but 1 -> 2 -> 5 -> 7 works.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [0] + [int(x) for x in data[1:1 + n]]
pos = 1
while pos < n and a[pos] > 0:
    pos = min(n, pos + a[pos])
print("YES" if pos >= n else pos)
