import sys

# Mistake: right greedy, but it prints the farthest stone as a 0-based index, one less than the
# stone number the statement asks for.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
reach = 0
i = 0
while i <= reach and reach < n - 1:
    reach = max(reach, i + a[i])
    i += 1
print("YES" if reach >= n - 1 else reach)
