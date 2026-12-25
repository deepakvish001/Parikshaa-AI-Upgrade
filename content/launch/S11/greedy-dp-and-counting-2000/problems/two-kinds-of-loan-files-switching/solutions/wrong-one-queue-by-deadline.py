import sys


def earliest_close(s, home, vehicle):
    # home and vehicle are lists of (p, d). Return the earliest minute, or -1.
    home = sorted(home, key=lambda f: f[1])
    vehicle = sorted(vehicle, key=lambda f: f[1])
    t, last = 0, None
    for p, d, kind in sorted([(p, d, 0) for p, d in home] + [(p, d, 1) for p, d in vehicle], key=lambda f: (f[1], f[2])):
        t += p + (s if last is not None and last != kind else 0)
        last = kind
        if t > d:
            return -1
    return t
    n, m = len(home), len(vehicle)
    inf = 1 << 60
    row_h = [inf] * (m + 1)
    row_v = [inf] * (m + 1)
    for i in range(n + 1):
        new_h = [inf] * (m + 1)
        new_v = [inf] * (m + 1)
        if i:
            p, d = home[i - 1]
            for j in range(m + 1):
                a = row_h[j]
                b = row_v[j] + s
                t = (a if a < b else b) + p
                if i == 1 and j == 0:
                    t = p
                if t <= d:
                    new_h[j] = t
        for j in range(1, m + 1):
            p, d = vehicle[j - 1]
            a = new_v[j - 1]
            b = new_h[j - 1] + s
            t = (a if a < b else b) + p
            if i == 0 and j == 1:
                t = p
            if t <= d:
                new_v[j] = t
        row_h, row_v = new_h, new_v
        best = min(row_h[m], row_v[m])  # viz: row
    return best if best < inf else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[0], data[1], data[2]
    files = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n + m)]
    print(earliest_close(s, files[:n], files[n:]))


main()
