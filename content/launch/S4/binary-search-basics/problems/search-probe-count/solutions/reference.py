import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        # The lesson's template, exactly as the statement shows it, with a counter of looks.
        lo, hi = 0, n - 1
        looks = 0
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            looks += 1  # viz: look
            if a[mid] == x:
                break  # found: this look counts too
            if a[mid] < x:
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(str(looks))  # viz: done
    sys.stdout.write("\n".join(out) + "\n")


main()
