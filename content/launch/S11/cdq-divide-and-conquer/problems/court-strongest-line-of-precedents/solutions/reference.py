import sys


def strongest_line(a, s, t, w):
    # a, s, t, w: level, authority, length and own value of each judgment, in date order.
    n = len(a)
    total = w[:]
    none = -(1 << 60)
    level = a.__getitem__

    def solve(lo, hi):
        if hi - lo <= 96:
            for i in range(lo, hi):
                gain = 0
                ai = a[i]
                ti = t[i]
                for j in range(lo, i):
                    if a[j] <= ai:
                        cand = total[j] + s[j] * ti
                        if cand > gain:
                            gain = cand
                if w[i] + gain > total[i]:
                    total[i] = w[i] + gain
                gain = total[i]  # viz: judge
            return
        mid = (lo + hi) // 2
        solve(lo, mid)
        points = sorted(set(t[mid:hi]))
        place = {x: i for i, x in enumerate(points)}
        size = 1
        while size < len(points):
            size *= 2
        points += [points[-1]] * (size - len(points))
        slope = [0] * (2 * size)
        height = [none] * (2 * size)
        left = sorted(range(lo, mid), key=level)
        have = mid - lo
        p = 0
        for i in sorted(range(mid, hi), key=level):
            ai = a[i]
            while p < have and a[left[p]] <= ai:
                j = left[p]
                p += 1
                m = s[j]
                c = total[j]
                node = 1
                begin = 0
                half = size >> 1
                while True:
                    other = slope[node]
                    base = height[node]
                    x = points[begin + half]
                    if m * x + c > other * x + base:
                        slope[node] = m
                        height[node] = c
                        m, other = other, m
                        c = base
                    if not half:
                        break
                    if m > slope[node]:
                        node = 2 * node + 1
                        begin += half
                    else:
                        node = 2 * node
                    half >>= 1
            x = t[i]
            node = size + place[x]
            gain = 0
            while node:
                value = slope[node] * x + height[node]
                if value > gain:
                    gain = value
                node >>= 1
            if w[i] + gain > total[i]:
                total[i] = w[i] + gain
        solve(mid, hi)

    solve(0, n)
    return max(total)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(strongest_line(data[1::4], data[2::4], data[3::4], data[4::4]))


main()
