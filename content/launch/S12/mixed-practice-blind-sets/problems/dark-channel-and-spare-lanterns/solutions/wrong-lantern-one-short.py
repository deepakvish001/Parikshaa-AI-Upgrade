import sys


def first_bright_minute(size, k, x, s):
    # Lamp i is in cell x[i] and starts at minute s[i]. Return the first fully lit minute.
    lamps = sorted(zip(x, s), key=lambda p: p[0] + p[1])

    def enough(t):
        width = max(1, 2 * t)
        lit_to = reach = used = 0
        for cell, start in lamps:
            r = t - start
            if r < 0:
                continue
            a = cell - r
            if a > lit_to + 1:
                first = lit_to if lit_to > reach else reach
                first += 1
                if first < a:
                    need = (a - first + width - 1) // width
                    used += need
                    reach = first + need * width - 1
            if cell + r > lit_to:
                lit_to = cell + r
        first = max(lit_to, reach) + 1
        if first <= size:
            used += (size - first + width) // width
        return used <= k

    lo, hi = 0, min(s) + size
    while lo < hi:
        mid = (lo + hi) // 2  # viz: try
        if enough(mid):
            hi = mid  # viz: yes
        else:
            lo = mid + 1  # viz: no
    return lo


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    size, n, k = data[:3]
    print(first_bright_minute(size, k, data[3::2], data[4::2]))


main()
