import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # Before a[i] (0-based) there are a[i] - 1 smaller positive numbers; i of them are used,
    # so miss(i) = a[i] - i - 1 of them are free. miss(i) never goes down as i grows.
    out = []
    for j in range(q):
        k = int(data[2 + n + j])
        # First true of miss(i) >= k: the first used number with at least k free numbers before it.
        # If there is none, all n used numbers come before the answer: the default is n.
        lo, hi, ans = 0, n - 1, n
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] - mid - 1 >= k:
                ans = mid   # viz: first
                hi = mid - 1
            else:
                lo = mid + 1
        # Exactly ans used numbers are smaller than the answer, so the answer is k + ans.
        out.append(k + ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
