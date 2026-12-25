import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    m = [0] + [int(x) for x in data[2:2 + k]]
    drops = [int(x) for x in data[2 + k:]]
    total = 0
    for l in range(n):
        have = {}
        dirty = 0
        for r in range(l, n):
            c = drops[r]
            old = have.get(c, 0)
            new = (old + 1) % m[c]
            have[c] = new
            dirty += (new != 0) - (old != 0)
            if dirty == 0:
                total += 1
    print(total)


main()
