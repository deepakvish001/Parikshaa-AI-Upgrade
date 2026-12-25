import sys

data = sys.stdin.read().split()
s, k = data[0], int(data[1])
seen = {0: 1}
value, power, total = 0, 1 % k, 0
for ch in reversed(s):
    value = (int(ch) * power + value) % k
    power = power * 10 % k
    total += seen.get(value, 0)
    seen[value] = seen.get(value, 0) + 1
print(total)
