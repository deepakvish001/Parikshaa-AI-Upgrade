import sys


def common_slots(a, b):
    # a, b: clean lists of free slots [l, r): sorted, no overlap, no touch inside one list.
    # Two pointers: i walks Meera's slots, j walks Kabir's slots.
    i = 0
    j = 0
    res = []
    while i < len(a) and j < len(b):
        lo = max(a[i][0], b[j][0])
        hi = min(a[i][1], b[j][1])  # viz: compare
        if lo < hi:
            # A real common slot (lo == hi would be an empty slot: they only touch).
            res.append((lo, hi))  # viz: take
        # The slot that ends first cannot meet any later slot of the other list: move past it.
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return res


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = []
        for _ in range(n):
            a.append((int(data[pos]), int(data[pos + 1])))
            pos += 2
        b = []
        for _ in range(m):
            b.append((int(data[pos]), int(data[pos + 1])))
            pos += 2
        res = common_slots(a, b)
        out.append(str(len(res)))
        for lo, hi in res:
            out.append(f"{lo} {hi}")
    sys.stdout.write("\n".join(out) + "\n")


main()
