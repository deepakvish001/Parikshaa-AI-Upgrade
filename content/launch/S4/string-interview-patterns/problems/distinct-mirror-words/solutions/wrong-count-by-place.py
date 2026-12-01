import sys

# Counts every mirror word by its place (start, end), with no set: the same word at 2 places is
# counted twice. That answers "how many mirror pieces", not "how many different mirror words".
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = data[1].decode()
total = 0
for c in range(2 * n - 1):
    l = c // 2
    r = l + c % 2
    while l >= 0 and r < n and s[l] == s[r]:
        total += 1
        l -= 1
        r += 1
print(total)
