import sys


def hang_frames(c, k):
    # c[i] frames of colour i + 1. Return the colours in loop order, or [].
    total = sum(c)
    m = len(c)
    changes = total - k
    if changes == 0:
        return [1] * total if m == 1 else []
    if changes < max(2, m):
        return []
    half = (changes + 1) // 2
    if sum(min(x, half) for x in c) < changes:
        return []
    blocks = [1] * m
    spare = changes - m
    for i in range(m):
        extra = min(spare, min(c[i], half) - 1)
        blocks[i] += extra
        spare -= extra
    order = sorted(range(m), key=lambda i: -blocks[i])
    ring = [0] * changes
    at = 0
    for i in order:
        for _ in range(blocks[i]):
            ring[at] = i + 1  # viz: place
            at += 2
            if at >= changes:
                at = 1
    loop = []
    long_done = [False] * m
    for colour in ring:
        size = 1
        if not long_done[colour - 1]:
            long_done[colour - 1] = True
            size = c[colour - 1] - blocks[colour - 1] + 1
        loop.extend([colour] * size)
    return loop


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    loop = hang_frames([int(x) for x in data[2:2 + m]], k)
    if loop:
        print(*loop)
    else:
        print(-1)


main()
