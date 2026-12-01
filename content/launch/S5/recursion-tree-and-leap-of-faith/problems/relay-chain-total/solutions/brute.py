import sys

# Brute force: walk the chain with a while loop and add the kms. No recursion, no stack.
data = sys.stdin.read().split()
n = int(data[0])
v = [0] + [int(x) for x in data[1:n + 1]]
nxt = [0] + [int(x) for x in data[n + 1:2 * n + 1]]
total = 0
i = 1
while i != 0:
    total += v[i]
    i = nxt[i]
print(total)
