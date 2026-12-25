import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, top = A[1], A[2], A[3]
order = list(range(n))  # order[i]: the rank of the depth at place i
if kind == "up":
    pass
elif kind == "down":
    order.reverse()
elif kind == "two":
    # a falling shallow part, one borehole, a falling deep part
    half = (n - 1) // 2
    order = list(range(half))[::-1] + [half] + list(range(half + 1, n))[::-1]
elif kind == "three":
    # falling, two middle ones, falling: exactly one or two in the way
    half = max(0, (n - 2) // 2)
    order = list(range(half))[::-1] + list(range(half, min(n, half + 2)))[::-1] + list(range(min(n, half + 2), n))[::-1]
elif kind == "blocks":
    # rising steps of falling blocks
    size = max(1, int(n**0.5))
    order = [i for s in range(0, n, size) for i in reversed(range(s, min(n, s + size)))]
elif kind == "drops":
    # falling steps of rising blocks
    size = max(1, int(n**0.5))
    order = [i for s in reversed(range(0, n, size)) for i in range(s, min(n, s + size))]
elif kind == "near":
    # nearly sorted
    keys = [(i + rng.randint(0, 6), i) for i in range(n)]
    order = [i for _, i in sorted(keys)]
elif kind == "fold":
    # the west half falls to the middle, the east half rises, mixed depths
    order = list(range(0, n, 2))[::-1] + list(range(1, n, 2))
elif kind == "roof":
    order = list(range(0, n, 2)) + list(range(1, n, 2))[::-1]
elif kind == "bits":
    size = 1
    while size < n:
        size *= 2
    width = max(1, size.bit_length() - 1)
    order = [r for r in (int(format(i, f"0{width}b")[::-1], 2) for i in range(size)) if r < n]
elif kind == "slope":
    # falls slowly with a lot of noise: long stacks
    keys = [(-i + rng.randint(0, n // 4 + 1), i) for i in range(n)]
    place = sorted(range(n), key=lambda i: keys[i])
    for depth, i in enumerate(place):
        order[i] = depth
elif kind == "layers":
    # a few long falling lines on top of each other, mixed along the road
    count_ = 4
    lines = [list(range(s * n // count_, (s + 1) * n // count_)) for s in range(count_)]
    pick = [s for s in range(count_) for _ in lines[s]]
    rng.shuffle(pick)
    order = [lines[s].pop() for s in pick]
else:
    rng.shuffle(order)
depths = sorted(rng.sample(range(1, top + 1), n))
print(n)
print(*(depths[r] for r in order))
