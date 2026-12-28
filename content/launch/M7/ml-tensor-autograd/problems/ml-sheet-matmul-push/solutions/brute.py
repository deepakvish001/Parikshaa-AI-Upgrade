import sys


def main():
    rows = sys.stdin.read().split("\n")
    at = 1

    def take():
        nonlocal at
        shape = [int(x) for x in rows[at].split()][1:]
        flat = [float(x) for x in rows[at + 1].split()]
        at += 2
        return shape, flat

    def show(shape, flat):
        print(*([len(shape)] + shape))
        print(" ".join("%.10g" % x for x in flat))

    for _ in range(int(rows[0])):
        old, same = rows[at].split()
        old, same = float(old), int(same)
        at += 1
        sa, a = take()
        sb, b = (sa, a) if same else take()
        sc, c = take()
        ss, s = take()
        m, k = (1, sa[0]) if len(sa) == 1 else sa
        p = 1 if len(sb) == 1 else sb[1]
        y = [c[q] for _ in range(m) for q in range(p)]
        da = [old] * len(a)
        db = da if same else [old] * len(b)
        dc = [old] * p
        for i in range(m):
            for q in range(p):
                dc[q] += s[i * p + q]
                for j in range(k):
                    y[i * p + q] += a[i * k + j] * b[j * p + q]
                    da[i * k + j] += s[i * p + q] * b[j * p + q]
                    db[j * p + q] += s[i * p + q] * a[i * k + j]
        show(ss, y)
        show(sa, da)
        if not same:
            show(sb, db)
        show(sc, dc)


main()
