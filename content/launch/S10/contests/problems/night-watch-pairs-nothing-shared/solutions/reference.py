import sys


def watch_pairs(n, p, t, s):
    # p[i], t[i], s[i]: patrol, tent and school of scout i. Return the number of pairs.
    total = 0
    for mask in range(8):
        groups = {}
        for i in range(n):
            key = (p[i] if mask & 1 else 0, t[i] if mask & 2 else 0, s[i] if mask & 4 else 0)
            groups[key] = groups.get(key, 0) + 1
        same = sum(c * (c - 1) // 2 for c in groups.values())
        total += -same if bin(mask).count("1") % 2 else same  # viz: mask
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1::3]]
    t = [int(x) for x in data[2::3]]
    s = [int(x) for x in data[3::3]]
    print(watch_pairs(n, p, t, s))


main()
