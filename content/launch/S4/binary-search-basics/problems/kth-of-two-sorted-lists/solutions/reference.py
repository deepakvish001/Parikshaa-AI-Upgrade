import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    A = [int(x) for x in data[3:3 + n]]
    B = [int(x) for x in data[3 + n:3 + n + m]]
    out = []
    pos = 3 + n + m
    for _ in range(q):
        a, b, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        # i = how many of the k smallest stubs come from gate A; then j = k - i come from gate B.
        # Find the smallest i in [lo, hi] with B[k - i - 1] <= A[i] (true at i = hi).
        lo = max(0, k - b)
        hi = min(a, k)
        while lo < hi:
            mid = lo + (hi - lo) // 2
            j = k - mid
            if B[j - 1] <= A[mid]:   # viz: probe
                hi = mid
            else:
                lo = mid + 1
        i = lo
        j = k - i
        ans = 0
        if i > 0:
            ans = A[i - 1]
        if j > 0 and B[j - 1] > ans:
            ans = B[j - 1]
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
