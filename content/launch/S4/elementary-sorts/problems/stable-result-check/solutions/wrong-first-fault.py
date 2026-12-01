import sys

data = sys.stdin.read().split()
n = int(data[0])
key = [0] + [int(data[2 * r - 1]) for r in range(1, n + 1)]
p = [int(x) for x in data[2 * n + 1:3 * n + 1]]
answer = "YES"
# BUG: 1 pass that reports the first fault it meets, so a swapped tie near the front
# hides a key drop further on, although NOT_SORTED must win.
for x in range(1, n):
    a, b = p[x - 1], p[x]
    if key[a] > key[b]:
        answer = "NO NOT_SORTED"
        break
    if key[a] == key[b] and a > b:
        answer = "NO NOT_STABLE"
        break
print(answer)
