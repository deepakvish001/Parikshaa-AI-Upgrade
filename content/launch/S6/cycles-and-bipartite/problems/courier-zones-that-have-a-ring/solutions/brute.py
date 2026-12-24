import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]

    def reach(start, skip):
        seen = {start}
        changed = True
        while changed:
            changed = False
            for i, (a, b) in enumerate(roads):
                if i != skip and (a in seen) != (b in seen):
                    seen.update((a, b))
                    changed = True
        return seen

    zones = set()
    for i, (a, b) in enumerate(roads):
        if b in reach(a, i):
            zones.add(min(reach(a, -1)))
    print(len(zones))


main()
