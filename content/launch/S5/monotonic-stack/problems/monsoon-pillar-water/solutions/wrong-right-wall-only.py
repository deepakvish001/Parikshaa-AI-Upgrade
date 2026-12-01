import sys


# Wrong: fills each layer up to the new, taller pillar i, forgetting that the left wall may be
# lower. In 2 0 3 the water over the 0 can only rise to 2 (it spills over the left pillar), not 3.
def trapped_water(h):
    water = 0
    stack = []
    for i in range(len(h)):
        while stack and h[stack[-1]] < h[i]:
            bottom = stack.pop()
            if not stack:
                break
            left = stack[-1]
            water += (i - left - 1) * (h[i] - h[bottom])
        stack.append(i)
    return water


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    h = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append(str(trapped_water(h)))
print("\n".join(out))
