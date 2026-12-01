import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    r = [int(v) for v in data[2:2 + n]]
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        lo, hi = 0, n - 1  # the roll, if it is here, sits in seats lo..hi (0-based)
        pos = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2  # viz: probe
            if r[mid] == x:
                pos = mid + 1  # seats are numbered from 1
                break
            if r[mid] < x:
                lo = mid + 1  # x is larger: it can only be to the right of mid
            else:
                hi = mid - 1  # x is smaller: it can only be to the left of mid
        out.append(str(pos))  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
