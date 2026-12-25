import sys


def cheapest_remake(a, b, c, o, e):
    m = len(b)
    inf = 10**18
    kept = [0] + [inf] * m
    cut = [inf] * (m + 1)
    stitch = [inf] + [o + j * e for j in range(1, m + 1)]
    for i in range(1, len(a) + 1):
        x = a[i - 1]
        new_kept = [inf] * (m + 1)
        new_cut = [o + i * e] + [inf] * m
        new_stitch = [inf] * (m + 1)
        for j in range(1, m + 1):
            # wrong: a new run may only be opened after a kept or dyed patch
            new_cut[j] = min(kept[j] + o + e, cut[j] + e)
            new_stitch[j] = min(new_kept[j - 1] + o + e, new_stitch[j - 1] + e)
            before = min(kept[j - 1], cut[j - 1], stitch[j - 1])
            new_kept[j] = before + (0 if x == b[j - 1] else c)
        kept, cut, stitch = new_kept, new_cut, new_stitch
    return min(kept[m], cut[m], stitch[m])


def main():
    a, b, c, o, e = sys.stdin.read().split()
    print(cheapest_remake(a, b, int(c), int(o), int(e)))


main()
