import sys

# Mistake: trusts the last start without checking the whole circle. When the pumps give less fuel in
# total than the roads use, no start works, but it still prints a pump number.
data = sys.stdin.buffer.read().split()
n = int(data[0])
g = [int(x) for x in data[1:1 + n]]
c = [int(x) for x in data[1 + n:1 + 2 * n]]
start, tank = 1, 0
for i in range(1, n + 1):
    tank += g[i - 1] - c[i - 1]
    if tank < 0:
        start, tank = i + 1, 0
print(start if start <= n else -1)
