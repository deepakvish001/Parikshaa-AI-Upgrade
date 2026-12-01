import sys

# Plainly correct: for every start l, add the days l, l + 1, ... one by one. No value is
# negative, so once the total passes S every longer block from l passes it too: stop there.
data = sys.stdin.read().split()
n, S = int(data[0]), int(data[1])
r = [int(x) for x in data[2:2 + n]]
count = 0
for l in range(n):
    total = 0
    for j in range(l, n):
        total += r[j]
        if total > S:
            break
        count += 1
print(count)
