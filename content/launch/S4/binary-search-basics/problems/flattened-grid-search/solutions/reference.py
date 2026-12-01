import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    g = [[int(data[3 + r * m + c]) for c in range(m)] for r in range(n)]
    total = n * m
    out = []
    pos = 3 + total
    for t in range(q):
        x = int(data[pos + t])
        # Read the rack as 1 sorted list: reading place i is shelf i // m, slot i % m.
        # Find the first place i with code >= x.
        lo, hi = 0, total
        while lo < hi:
            mid = lo + (hi - lo) // 2
            r, c = mid // m, mid % m
            if g[r][c] >= x:   # viz: probe
                hi = mid
            else:
                lo = mid + 1
        if lo < total and g[lo // m][lo % m] == x:
            out.append(f"{lo // m + 1} {lo % m + 1}")
        else:
            out.append("-1")
    sys.stdout.write("\n".join(out) + "\n")


main()
