import sys

data = sys.stdin.read().split()
s, k = data[0], int(data[1])
seen = {0: 1}
value, total = 0, 0
for ch in s:
    value = (value * 10 + int(ch)) % k
    total += seen.get(value, 0)
    seen[value] = seen.get(value, 0) + 1
print(total)
