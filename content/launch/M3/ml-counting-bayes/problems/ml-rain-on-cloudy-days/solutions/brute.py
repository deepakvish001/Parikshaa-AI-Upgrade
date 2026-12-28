import sys


def share(given, other):
    kept = []
    for g, o in zip(given, other):
        if g == 1:
            kept.append(o)
    if not kept:
        return -1.0
    return kept.count(1) / len(kept)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        cloud = [int(x) for x in data[at + 1:at + 1 + n]]
        rain = [int(x) for x in data[at + 1 + n:at + 1 + 2 * n]]
        at += 1 + 2 * n
        print("%.6f %.6f" % (share(cloud, rain), share(rain, cloud)))


main()
