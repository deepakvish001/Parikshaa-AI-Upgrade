import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    reach = data[0]
    at = 1
    jeeps = []
    for _ in range(2):
        x, y, count = data[at:at + 3]
        at += 3
        seconds = []
        for _ in range(count):
            t, vx, vy = data[at:at + 3]
            at += 3
            seconds += [(vx, vy)] * t
        jeeps.append((x, y, seconds))
    (ax, ay, a), (bx, by, b) = jeeps
    end = max(len(a), len(b))
    a += [(0, 0)] * (end - len(a))
    b += [(0, 0)] * (end - len(b))
    px, py = bx - ax, by - ay
    total = 0.0
    for (avx, avy), (bvx, bvy) in zip(a, b):
        vx, vy = bvx - avx, bvy - avy

        def far(s):
            return (px + vx * s) ** 2 + (py + vy * s) ** 2 - reach * reach

        low, high = 0.0, 1.0
        for _ in range(70):
            one = low + (high - low) / 3
            two = high - (high - low) / 3
            if far(one) <= far(two):
                high = two
            else:
                low = one
        near = min((0.0, 1.0, low), key=far)
        if far(near) <= 0:
            edges = []
            for outside in (0.0, 1.0):
                inside = near
                if far(outside) <= 0:
                    inside = outside
                else:
                    for _ in range(60):
                        mid = (inside + outside) / 2
                        if far(mid) <= 0:
                            inside = mid
                        else:
                            outside = mid
                edges.append(inside)
            total += edges[1] - edges[0]
        px, py = px + vx, py + vy
    print(f"{total:.6f}")


main()
