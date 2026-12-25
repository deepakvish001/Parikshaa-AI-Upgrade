import sys


def first_wet(cloud, vx, vy, lamps):
    # cloud: corners (x, y) counter-clockwise. Return the first wet minute of each lamp, or -1.
    points = sorted((vx * y - vy * x, vx * x + vy * y) for x, y in cloud)

    def chain(sign):
        best = {}
        for s, u in points:
            if s not in best or sign * u < sign * best[s]:
                best[s] = u
        hull = []
        for s, u in best.items():
            while len(hull) > 1:
                (a, b), (c, d) = hull[-2], hull[-1]
                if sign * ((c - a) * (u - b) - (d - b) * (s - a)) > 0:
                    break
                hull.pop()
            hull.append((s, u))
        return [p[0] for p in hull], hull

    low_s, low = chain(1)
    high_s, high = chain(-1)
    speed = vx * vx + vy * vy

    def cut(keys, hull, s):
        i = min(bisect_right(keys, s), len(hull) - 1) - 1
        (a, b), (c, d) = hull[i], hull[i + 1]
        return b * (c - a) + (d - b) * (s - a), c - a

    answers = []
    for x, y in lamps:
        s, u = vx * y - vy * x, vx * x + vy * y
        answer = -1
        if low_s[0] <= s <= low_s[-1]:
            bottom, width = cut(low_s, low, s)
            top, span = cut(high_s, high, s)
            first = max(0, -((top - u * span) // (speed * span)))
            last = (u * width - bottom) // (speed * width)
            if first <= last:
                answer = first
        answers.append(answer)  # viz: lamp
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, vx, vy = data[:4]
    cloud = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(n)]
    base = 4 + 2 * n
    lamps = [(data[base + 2 * j], data[base + 2 * j + 1]) for j in range(q)]
    print(*first_wet(cloud, vx, vy, lamps), sep="\n")


from bisect import bisect_right
main()
