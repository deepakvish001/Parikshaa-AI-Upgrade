import sys

# Plainly correct: for every start, extend the block to the right with a fresh colour count and
# stop as soon as some colour appears more than k times; every block before that point is neat.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
c = [int(x) for x in data[2:2 + n]]
total = 0
for i in range(n):
    cnt = {}
    for j in range(i, n):
        cnt[c[j]] = cnt.get(c[j], 0) + 1
        if cnt[c[j]] > k:
            break
        total += 1
print(total)
