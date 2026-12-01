import sys


# Wrong: walks the line only once, as if it were a row and not a circle.
# A diya whose taller neighbour is before it (across the start) keeps -1.
def steps_to_taller(h):
    n = len(h)
    ans = [-1] * n
    stack = []
    for i in range(n):
        while stack and h[stack[-1]] < h[i]:
            top = stack.pop()
            ans[top] = i - top
        stack.append(i)
    return ans


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    h = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append(" ".join(map(str, steps_to_taller(h))))
print("\n".join(out))
