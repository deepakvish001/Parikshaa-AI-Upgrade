import sys

# Bug: forgets that the sheet is turned and runs the plain search template on it as if it were sorted.
# The halving then throws away the half that holds the number.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for t in range(q):
    x = int(data[2 + n + t])
    lo, hi, pos = 0, n - 1, -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == x:
            pos = mid + 1
            break
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    out.append(pos)
sys.stdout.write("\n".join(map(str, out)) + "\n")
