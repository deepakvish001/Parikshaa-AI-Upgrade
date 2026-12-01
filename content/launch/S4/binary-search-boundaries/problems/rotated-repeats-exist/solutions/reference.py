import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # The turn t: the index just after the only drop a[i - 1] > a[i], or 0 when there is no drop.
    # With repeated prices a binary search cannot find it faster than O(n) in the worst case,
    # so we walk the list once, before the questions.
    t = 0
    for i in range(1, n):
        if a[i - 1] > a[i]:
            t = i   # viz: turn
            break
    # Run 1 is a[0..t-1] (prices >= a[0]), run 2 is a[t..n-1] (prices <= a[0]). Both are sorted.
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        if t > 0 and x >= a[0]:
            lo, hi = 0, t - 1
        else:
            lo, hi = t, n - 1
        found = False
        while lo <= hi:
            mid = lo + (hi - lo) // 2   # viz: probe
            if a[mid] == x:
                found = True
                break
            if a[mid] < x:
                lo = mid + 1
            else:
                hi = mid - 1
        out.append("YES" if found else "NO")   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
