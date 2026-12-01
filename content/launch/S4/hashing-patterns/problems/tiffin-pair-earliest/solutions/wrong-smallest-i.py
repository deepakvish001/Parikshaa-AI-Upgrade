import sys

# Mistake: orders the pairs by i first. For each i from the left it asks "does T - w[i] occur
# later?" (a map of last positions), so it prints the pair with the smallest i, not the one
# that is complete first (the smallest j).
data = sys.stdin.buffer.read().split()
n, t = int(data[0]), int(data[1])
w = [int(x) for x in data[2:2 + n]]
last = {}
for j in range(1, n + 1):
    last[w[j - 1]] = j
ans = "-1"
for i in range(1, n + 1):
    j = last.get(t - w[i - 1], 0)
    if j > i:
        ans = f"{i} {j}"
        break
print(ans)
