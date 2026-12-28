import sys


def lane_walks(shop, homes):
    walks = []
    for home in homes:
        walk = 0.0
        for s, h in zip(shop, home):
            walk += h - s if h > s else s - h
        walks.append(walk)
    return walks


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        shop = [float(x) for x in data[at:at + d]]
        at += d
        homes = []
        for _ in range(n):
            homes.append([float(x) for x in data[at:at + d]])
            at += d
        print(" ".join("%.6f" % w for w in lane_walks(shop, homes)))


main()
