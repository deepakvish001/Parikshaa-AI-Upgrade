import sys

# Bug (a tempting wrong greedy): cuts as soon as the CURRENT letter does not appear again,
# without remembering that an earlier letter of the same part still appears later.
# On "abba" it cuts after "abb", and the last "a" lands in a second box.
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = data[1].decode()
last = {}
for i in range(n):
    last[s[i]] = i
sizes = []
start = 0
for i in range(n):
    if last[s[i]] == i:
        sizes.append(i - start + 1)
        start = i + 1
if start < n:
    sizes.append(n - start)
print(len(sizes))
print(" ".join(map(str, sizes)))
