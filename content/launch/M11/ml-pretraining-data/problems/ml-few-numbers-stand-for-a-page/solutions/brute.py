import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, bands, rows = data[at:at + 3]
        at += 3
        H = bands * rows
        a = data[at:at + H]
        b = data[at + H:at + 2 * H]
        at += 2 * H
        sets, sigs = [], []
        for _ in range(n):
            size = data[at]
            s = set(data[at + 1:at + 1 + size])
            at += 1 + size
            sets.append(s)
            sigs.append([min((a[h] * x + b[h]) % 2147483647 for x in s) for h in range(H)])
        out = []
        for i in range(n):
            for j in range(i + 1, n):
                same = [sigs[i][h] == sigs[j][h] for h in range(H)]
                if any(all(same[k * rows:k * rows + rows]) for k in range(bands)):
                    both = sum(1 for x in sets[i] if x in sets[j])
                    out.append("%d %d %.9f %.9f" % (i, j, sum(same) / H, both / (len(sets[i]) + len(sets[j]) - both)))
        print(len(out))
        for row in out:
            print(row)


main()
