import sys

# Bug (a tempting wrong greedy): only looks to the left. It gives 1 more than the left
# neighbour when the marks go up, and 1 otherwise, so a child with more marks than its
# RIGHT neighbour can get too few (9 7 4 2 gets 4 toffees instead of 10).
data = sys.stdin.buffer.read().split()
n = int(data[0])
m = [int(x) for x in data[1:1 + n]]
c = [1] * n
for i in range(1, n):
    if m[i] > m[i - 1]:
        c[i] = c[i - 1] + 1
print(sum(c))
