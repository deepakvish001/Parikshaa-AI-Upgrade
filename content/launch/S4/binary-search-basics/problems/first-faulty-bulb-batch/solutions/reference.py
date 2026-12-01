import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + 2 * k])
        s = data[2 + 2 * k].decode()
        # Invariant: every batch left of lo is G; ans is the leftmost B seen so far (0-based), or -1.
        lo, hi = 0, n - 1
        ans = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2  # viz: look
            if s[mid] == "B":
                ans = mid  # a B: the first B is here or to the left
                hi = mid - 1
            else:
                lo = mid + 1  # a G: every batch up to mid is G
        out.append(str(ans + 1 if ans >= 0 else -1))  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
