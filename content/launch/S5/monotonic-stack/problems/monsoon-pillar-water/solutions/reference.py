import sys


def trapped_water(h):
    # Total units of water that stand on top of the pillars after the rain.
    # The stack holds pillars that can still be the left wall of a pool; heights never go up
    # from bottom to top. When a taller pillar i comes, the pillar on top is the floor of a
    # dip: fill one flat layer above it, between the new top (left wall) and i (right wall).
    water = 0
    stack = []
    for i in range(len(h)):
        while stack and h[stack[-1]] < h[i]:
            bottom = stack.pop()
            if not stack:
                break  # no wall on the left: the water runs off
            left = stack[-1]
            width = i - left - 1
            depth = min(h[left], h[i]) - h[bottom]
            water += width * depth  # viz: layer
        stack.append(i)  # viz: push
    return water


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        h = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(str(trapped_water(h)))
    sys.stdout.write("\n".join(out) + "\n")


main()
