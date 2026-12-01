import sys

# Plainly correct, O(n^2): up[i] = the longest zigzag that ends at checkpoint i with a step up,
# down[i] = the same with a step down. A single checkpoint is a zigzag of length 1.
data = sys.stdin.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
up = [1] * n
down = [1] * n
for i in range(n):
    for j in range(i):
        if h[j] < h[i]:
            up[i] = max(up[i], down[j] + 1)
        elif h[j] > h[i]:
            down[i] = max(down[i], up[j] + 1)
print(max(max(up), max(down)))
