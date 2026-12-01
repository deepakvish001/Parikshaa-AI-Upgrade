import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = data[2]
    t = data[3]
    ans = []
    for c in t:
        # Rack labels are sorted, so "s[i] comes after c" is false, ..., false, true, ..., true.
        # Find the first index where it is true in the closed range [lo, hi];
        # idx = -1 means "no label comes after c".
        lo, hi = 0, n - 1
        idx = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if s[mid] > c:
                idx = mid
                hi = mid - 1  # viz: left
            else:
                lo = mid + 1  # viz: right
        # No label after c: wrap round to the first rack.
        got = s[idx] if idx != -1 else s[0]  # viz: answer
        ans.append(got)
    sys.stdout.write("".join(ans) + "\n")


main()
