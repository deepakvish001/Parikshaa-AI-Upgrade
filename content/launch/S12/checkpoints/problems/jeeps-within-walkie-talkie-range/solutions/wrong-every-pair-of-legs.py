import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    reach, at = data[0], 1
    jeeps = []
    for _ in range(2):
        x, y, count = data[at:at + 3]
        at += 3
        pieces, now = [], 0
        for _ in range(count):
            t, vx, vy = data[at:at + 3]
            at += 3
            pieces.append((now, now + t, x, y, vx, vy))
            x, y, now = x + vx * t, y + vy * t, now + t
        jeeps.append((pieces, now, x, y))
    end = max(jeeps[0][1], jeeps[1][1])
    for pieces, now, x, y in jeeps:
        if now < end:
            pieces.append((now, end, x, y, 0, 0))
    total = 0.0
    for s1, e1, x1, y1, u1, w1 in jeeps[0][0]:
        for s2, e2, x2, y2, u2, w2 in jeeps[1][0]:
            low, high = max(s1, s2), min(e1, e2)
            if low >= high:
                continue
            px = x2 + u2 * (low - s2) - x1 - u1 * (low - s1)
            py = y2 + w2 * (low - s2) - y1 - w1 * (low - s1)
            vx, vy, length = u2 - u1, w2 - w1, high - low
            speed = vx * vx + vy * vy
            if speed == 0:
                if px * px + py * py <= reach * reach:
                    total += length
                continue
            room = speed * reach * reach - (px * vy - py * vx) ** 2
            if room > 0:
                middle, root = -(px * vx + py * vy), room ** 0.5
                total += max(0.0, min(length, (middle + root) / speed) - max(0.0, (middle - root) / speed))
    print(f"{total:.6f}")


main()
