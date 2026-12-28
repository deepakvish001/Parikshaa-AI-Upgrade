import sys


def pick_crates(known, crate, new):
    n, k = len(known), max(crate) + 1
    keep = []
    for j in range(len(known[0])):
        col = [row[j] for row in known]
        if any(x != col[0] for x in col):
            mean = sum(col) / n
            spread = (sum((x - mean) ** 2 for x in col) / n) ** 0.5
            keep.append((j, mean, spread))
    centres = []
    for c in range(k):
        mine = [row for row, w in zip(known, crate) if w == c]
        centres.append([sum((row[j] - u) / s for row in mine) / len(mine) for j, u, s in keep])
    out = []
    for row in new:
        z = [(row[j] - u) / s for j, u, s in keep]
        far = [sum((a - b) ** 2 for a, b in zip(z, c)) ** 0.5 for c in centres]
        best = 0
        while far[best] - min(far) >= 1e-9:
            best += 1
        out.append((best, far[best]))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d, k = [int(x) for x in data[at:at + 4]]
        at += 4
        known, crate, new = [], [], []
        for _ in range(n):
            known.append([float(x) for x in data[at:at + d]])
            crate.append(int(data[at + d]))
            at += d + 1
        for _ in range(m):
            new.append([float(x) for x in data[at:at + d]])
            at += d
        for c, far in pick_crates(known, crate, new):
            print("%d %.6f" % (c, far))


main()
