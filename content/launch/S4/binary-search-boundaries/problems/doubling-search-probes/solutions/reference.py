import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]  # line p of the register is a[p - 1]
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        # Part 1, doubling: look at lines 1, 2, 4, 8, ... until a number >= x or the line is past n.
        looks = 0
        p = 1
        while p <= n:
            looks += 1  # viz: double
            if a[p - 1] >= x:
                break
            p *= 2
        # Part 2, the plain search on lines p / 2 + 1 .. min(p, n), exactly as the statement writes it.
        lo, hi = p // 2 + 1, min(p, n)
        pos = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            looks += 1  # viz: inner
            if a[mid - 1] == x:
                pos = mid
                break
            if a[mid - 1] < x:
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(f"{pos} {looks}")  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
