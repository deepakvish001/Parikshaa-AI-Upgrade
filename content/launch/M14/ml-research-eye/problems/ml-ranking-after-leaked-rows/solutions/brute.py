import sys


Z = 1.96


def lead(one, two):
    k = b = c = 0
    for x, y in zip(one, two):
        if x in "01" and y in "01":
            k += 1
            if x == "1" and y == "0":
                b += 1
            if x == "0" and y == "1":
                c += 1
    size = k + 2
    half = Z * (b + c + 1 - (b - c) ** 2 / size) ** 0.5 / size
    return (b - c) / size - half, (b - c) / size + half


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        rows = data[at + 2:at + 2 + m]
        at += 2 + m
        good = [r.count("1") + r.count("3") for r in rows]
        order = sorted(range(m), key=lambda j: (-good[j], j))
        for place, j in enumerate(order):
            k = rows[j].count("0") + rows[j].count("1")
            p = rows[j].count("1") / k
            mid = p + Z * Z / (2 * k)
            half = Z * (p * (1 - p) / k + Z * Z / (4 * k * k)) ** 0.5
            low, high = (mid - half) / (1 + Z * Z / k), (mid + half) / (1 + Z * Z / k)
            found = [lead(rows[j], rows[other]) for other in order[place + 1:]]
            first = found[0] if found else (0, 0)
            holds = sum(1 for lo, hi in found if lo > 0)
            turned = sum(1 for lo, hi in found if hi < 0)
            print("%d %.6f %.6f %.6f %.6f %.6f %.6f %d %d %d" % (j, good[j] / n, p, low, high, first[0], first[1], holds, turned, len(found) - holds - turned))


main()
