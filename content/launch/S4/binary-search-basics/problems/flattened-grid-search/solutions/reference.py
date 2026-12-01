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
        # The plain search template over the places 0..total - 1.
        lo, hi = 0, total - 1
        found = "-1"
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            r, c = mid // m, mid % m
            if g[r][c] == x:   # viz: probe
                found = f"{r + 1} {c + 1}"
                break
            if g[r][c] < x:
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(found)
    sys.stdout.write("\n".join(out) + "\n")


main()
