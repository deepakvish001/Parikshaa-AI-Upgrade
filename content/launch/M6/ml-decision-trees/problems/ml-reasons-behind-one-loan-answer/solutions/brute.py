import sys


def reasons(x, nodes):
    said = []
    i = 0
    while nodes[i][2] >= 0:
        f, limit, l, r, _ = nodes[i]
        if x[f] <= limit:
            said.append((f, "most", limit))
            i = l
        else:
            said.append((f, "above", limit))
            i = r
    ranges = []
    for j in range(len(x)):
        lows = [-1000000.0] + [c for f, w, c in said if f == j and w == "above"]
        highs = [1000000.0] + [c for f, w, c in said if f == j and w == "most"]
        ranges.append((sorted(lows)[-1], sorted(highs)[0]))
    return nodes[i][4], ranges


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, m = int(data[at]), int(data[at + 1])
        at += 2
        nodes = []
        for _ in range(m):
            f, th, l, r, v = data[at:at + 5]
            nodes.append((int(f), float(th), int(l), int(r), float(v)))
            at += 5
        x = [float(v) for v in data[at:at + d]]
        at += d
        answer, ranges = reasons(x, nodes)
        print("%.6f" % answer)
        for lo, hi in ranges:
            print("%.6f %.6f" % (lo, hi))


main()
