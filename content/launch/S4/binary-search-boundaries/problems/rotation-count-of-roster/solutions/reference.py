import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(v) for v in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        # a[i] <= last is false on the part that moved to the front and true from the smallest number on.
        # First true is the index of the smallest number, which is the number of turns k.
        last = a[n - 1]
        ans = n - 1
        lo, hi = 0, n - 1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] <= last:
                ans = mid  # viz: turned-part
                hi = mid - 1
            else:
                lo = mid + 1  # viz: front-part
        out.append(str(ans))  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
