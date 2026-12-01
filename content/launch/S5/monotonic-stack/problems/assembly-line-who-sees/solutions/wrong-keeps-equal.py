import sys


# Wrong: never removes a student of the same height. In 5 4 4 the second 4 stays on the
# stack behind the first, and the 5 counts both, but the first 4 hides the second.
def count_visible(h):
    n = len(h)
    ans = [0] * n
    stack = []
    for i in range(n - 1, -1, -1):
        seen = 0
        while stack and h[stack[-1]] < h[i]:
            stack.pop()
            seen += 1
        if stack:
            seen += 1
        ans[i] = seen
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
    out.append(" ".join(map(str, count_visible(h))))
print("\n".join(out))
