import sys


def one_cell(pairs, V, d, e, a, b):
    different = set(pairs)
    if not different:
        base = 1.0 / V
    else:
        friends = len([1 for x, y in different if y == b])
        known = len(set(y for x, y in different))
        base = e * known / len(different) / V
        if friends > 0:
            base += (friends - e) / len(different)
    after = {}
    for x, y in pairs:
        if x == a:
            after[y] = after.get(y, 0) + 1
    if not after:
        return base, 1.0
    total = sum(after.values())
    paid = 0.0
    for c in after.values():
        paid += d[0] if c == 1 else d[1] if c == 2 else d[2]
    mine = after.get(b, 0)
    if mine == 1:
        mine -= d[0]
    elif mine == 2:
        mine -= d[1]
    elif mine > 2:
        mine -= d[2]
    return mine / total + paid / total * base, paid / total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, V, M, q = [int(x) for x in data[at:at + 4]]
        d = [float(x) for x in data[at + 4:at + 7]]
        e = float(data[at + 7])
        at += 8
        earlier = [int(x) for x in data[at:at + M]]
        at += M
        later = [int(x) for x in data[at:at + M]]
        at += M
        pairs = list(zip(earlier, later))
        for _ in range(q):
            print("%.8f %.8f" % one_cell(pairs, V, d, e, int(data[at]), int(data[at + 1])))
            at += 2


main()
