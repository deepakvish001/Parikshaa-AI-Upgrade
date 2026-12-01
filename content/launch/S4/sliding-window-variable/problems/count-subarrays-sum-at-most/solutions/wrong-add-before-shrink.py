import sys

# Mistake: adds right - left + 1 before the shrink loop, so on the steps where the window is
# too big it also counts blocks whose total is above S.
data = sys.stdin.buffer.read().split()
n, S = int(data[0]), int(data[1])
r = [int(x) for x in data[2:2 + n]]
left = total = count = 0
for right in range(n):
    total += r[right]
    count += right - left + 1
    while total > S:
        total -= r[left]
        left += 1
print(count)
