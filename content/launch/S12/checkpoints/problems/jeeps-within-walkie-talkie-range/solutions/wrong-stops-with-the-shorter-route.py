import sys


def talk_time(reach, first, second):
    # A jeep is (x, y, legs) with legs (t, vx, vy). Return the total time within reach.
    ax, ay, a = first
    bx, by, b = second
    px, py = bx - ax, by - ay
    i = j = 0
    left_a, left_b = a[0][0], b[0][0]
    total = 0.0
    while i < len(a) and j < len(b):
        step = min(left_a if i < len(a) else 10**9, left_b if j < len(b) else 10**9)
        vx = (b[j][1] if j < len(b) else 0) - (a[i][1] if i < len(a) else 0)
        vy = (b[j][2] if j < len(b) else 0) - (a[i][2] if i < len(a) else 0)
        speed = vx * vx + vy * vy
        if speed == 0:
            if px * px + py * py <= reach * reach:
                total += step
        else:
            cross = px * vy - py * vx
            room = speed * reach * reach - cross * cross
            if room > 0:
                middle = -(px * vx + py * vy)
                root = sqrt(room)
                low = max(0.0, (middle - root) / speed)
                high = min(float(step), (middle + root) / speed)
                total += max(0.0, high - low)
        px, py = px + vx * step, py + vy * step  # viz: piece
        if i < len(a):
            left_a -= step
            if left_a == 0:
                i += 1
                left_a = a[i][0] if i < len(a) else 0
        if j < len(b):
            left_b -= step
            if left_b == 0:
                j += 1
                left_b = b[j][0] if j < len(b) else 0
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    jeeps = []
    for _ in range(2):
        x, y, count = data[at:at + 3]
        at += 3
        legs = [tuple(data[at + 3 * i:at + 3 * i + 3]) for i in range(count)]
        at += 3 * count
        jeeps.append((x, y, legs))
    print(f"{talk_time(data[0], jeeps[0], jeeps[1]):.6f}")


from math import sqrt

main()
