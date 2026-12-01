import sys

# Bug: forgets that only the first a and the first b tickets are sold. It searches the split over the
# whole rolls (n and m instead of a and b), so unsold stubs can land in the box.
data = sys.stdin.buffer.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
A = [int(x) for x in data[3:3 + n]]
B = [int(x) for x in data[3 + n:3 + n + m]]
out = []
pos = 3 + n + m
for _ in range(q):
    a, b, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    lo, hi, ans = max(0, k - m), min(n, k) - 1, min(n, k)
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if B[k - mid - 1] <= A[mid]:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    i, j = ans, k - ans
    ans = 0
    if i > 0:
        ans = A[i - 1]
    if j > 0 and B[j - 1] > ans:
        ans = B[j - 1]
    out.append(ans)
sys.stdout.write("\n".join(map(str, out)) + "\n")
