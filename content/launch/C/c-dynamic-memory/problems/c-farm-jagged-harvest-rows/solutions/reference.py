import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    m = next(data)
    q = next(data)
    rows = [[] for _ in range(m)]
    sums = [0] * m
    used = 0
    out = []
    for _ in range(q):
        k = next(data)
        r = next(data) - 1
        if k == 1:
            w = next(data)
            if not rows[r]:
                used += 1
            rows[r].append(w)
            sums[r] += w
        elif k == 2:
            if not rows[r]:
                out.append("-1")
                continue
            w = rows[r].pop()
            sums[r] -= w
            out.append(str(w))
            if not rows[r]:
                used -= 1
        elif k == 3:
            if rows[r]:
                used -= 1
            rows[r] = []
            sums[r] = 0
        else:
            out.append(f"{len(rows[r])} {sums[r]} {used}")
    out.append("held 0")
    print("\n".join(out))


main()
