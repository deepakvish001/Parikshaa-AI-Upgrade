import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k = data[:2]
    flasks = []  # rack, place in the rack, sort, size of the rack
    for r in range(m):
        sort, a = data[2 + 2 * r], data[3 + 2 * r]
        flasks += [(r, p, sort, a) for p in range(a)]
    dye = [0] * len(flasks)
    home = []

    def fill(at):
        if at == len(flasks):
            return 1
        rack, place, sort, a = flasks[at]
        ways = 0
        for d in range(len(home)):
            if home[d] != rack or dye[at - 1] == d:
                continue
            if sort == 2 and place == a - 1 and dye[at - a + 1] == d:
                continue
            dye[at] = d
            ways += fill(at + 1)
        if len(home) < k:
            fresh = k - len(home)
            dye[at] = len(home)
            home.append(rack)
            ways += fresh * fill(at + 1)
            home.pop()
        return ways

    print(fill(0) % 998244353)


main()
