import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, marked, per, lost = map(int, data[at + 2:at + 6])
        at += 6
        n = k * per + lost
        lamps = [(float(data[at + 3 * i]), float(data[at + 3 * i + 1])) for i in range(n)]
        name = [int(data[at + 3 * i + 2]) for i in range(n)]
        at += 3 * n
        far = float("inf")
        gap = [0.0 if c >= 0 else far for c in name]
        left = set(range(n))
        while left:
            i = min(left, key=lambda j: (gap[j], j))
            left.remove(i)
            x, y = lamps[i]
            for j in left:
                d = (x - lamps[j][0]) ** 2 + (y - lamps[j][1]) ** 2
                if d < gap[j]:
                    gap[j], name[j] = d, name[i]
        print(*name)


main()
