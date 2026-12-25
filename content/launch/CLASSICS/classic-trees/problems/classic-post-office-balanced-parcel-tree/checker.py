import sys


def fail(msg):
    print(msg)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
n = int(data[0])
values = [int(x) for x in data[1:n + 1]]
try:
    out = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    fail("not an integer")
if len(out) != n:
    fail("wrong amount of numbers")
if sorted(out) != values:
    fail("not the same numbers as the list")
left, right = [-1] * n, [-1] * n
stack = [0]
low = None
for i in range(1, n):
    v = out[i]
    if low is not None and v < low:
        fail("not the preorder of a search tree")
    last = -1
    while stack and out[stack[-1]] < v:
        last = stack.pop()
    if last >= 0:
        right[last] = i
        low = out[last]
    else:
        left[stack[-1]] = i
    stack.append(i)
height = [0] * (n + 1)
for i in range(n - 1, -1, -1):
    a = height[left[i]] if left[i] >= 0 else 0
    b = height[right[i]] if right[i] >= 0 else 0
    if abs(a - b) > 1:
        fail("not height-balanced at %d" % out[i])
    height[i] = 1 + max(a, b)
