import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    gone = [int(x) for x in data[2 * n + 2:]]
    found = []
    for rack in range(1, n + 1):
        if rack in gone:
            continue
        above, way, at = 0, "", rack
        while at != 1:
            for p in range(1, n + 1):
                if left[p] == at:
                    way, up = "L" + way, p
                if right[p] == at:
                    way, up = "R" + way, p
            if not above:
                above = up
            at = up
        if not above or above in gone:
            found.append((way, rack))
    found.sort()
    print(len(found))
    if found:
        print(*[rack for way, rack in found])


main()
