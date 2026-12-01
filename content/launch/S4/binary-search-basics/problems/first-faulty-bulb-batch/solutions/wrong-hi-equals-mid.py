import sys

# Bug: on a B it sets hi = mid instead of hi = mid - 1, while the loop still runs while lo <= hi. Once lo == hi on a
# B batch, mid stays the same, nothing changes, and the loop never ends.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + 2 * k])
    s = data[2 + 2 * k].decode()
    lo, hi = 0, n - 1
    ans = -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if s[mid] == "B":
            ans = mid
            hi = mid
        else:
            lo = mid + 1
    out.append(str(ans + 1 if ans >= 0 else -1))
sys.stdout.write("\n".join(out) + "\n")
