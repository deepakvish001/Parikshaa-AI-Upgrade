import sys


def seesaw_drive(n, h, par):
    # h[1..n]; par[i] is the older neighbour of village i >= 2. Return (roads, routes).
    length = [[0] * (n + 1), [0] * (n + 1)]
    count = [[1] * (n + 1), [1] * (n + 1)]
    best, ways = 0, 0
    for c in range(n, 1, -1):
        p = par[c]
        if h[c] == h[p]:
            continue
        side = 1 if h[c] > h[p] else 0
        arm = 1 + length[1 - side][c]  # viz: arm
        num = count[1 - side][c]
        have, old = length[side][p], count[side][p]
        total = have + arm
        if total > best:
            best, ways = total, old * num
        elif total == best:
            ways += old * num
        if arm > have:
            length[side][p], count[side][p] = arm, num  # viz: keep
        elif arm == have:
            count[side][p] = old + num
    if best == 0:
        return 0, n
    return best, ways


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = [0] + data[1:n + 1]
    par = [0, 0] + data[n + 1:]
    print(*seesaw_drive(n, h, par))


main()
