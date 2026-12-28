import sys


def far(a, b):
    return sum((u - v) ** 2 for u, v in zip(a, b)) ** 0.5


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, d, B = data[at:at + 4]
        at += 4
        old = []
        for _ in range(n):
            old.append((data[at:at + d], data[at + d]))
            at += d + 1
        balls = []
        for _ in range(B):
            balls.append((data[at:at + d], data[at + d]))
            at += d + 1
        for _ in range(m):
            q = data[at:at + d]
            at += d
            reach = [far(x, q) for x, _ in old]
            index = min(range(n), key=lambda i: (reach[i], i))
            floors = sorted((max(0.0, far(c, q) - r), b) for b, (c, r) in enumerate(balls))
            paid = B
            for place, (floor, b) in enumerate(floors):
                before = {other for _, other in floors[:place]}
                known = [reach[i] for i in range(n) if old[i][1] in before]
                if known and floor > min(known):
                    break
                paid += sum(1 for _, home in old if home == b)
            print("%d %.6f %d" % (index, reach[index], paid))


main()
