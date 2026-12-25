import sys


def main():
    data = sys.stdin.read().split()
    k, t, p = int(data[0]), data[1], data[2]
    letters = sorted(set(p))
    strips = [t]
    added = 0
    while True:
        for strip in strips:
            seen = 0
            for i in range(len(strip) - len(p) + 1):
                if strip[i:i + len(p)] == p:
                    seen += 1
            if seen >= k:
                print(added)
                return
        strips = [strip + c for strip in strips for c in letters]
        added += 1


main()
