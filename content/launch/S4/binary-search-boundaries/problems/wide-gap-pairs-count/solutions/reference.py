import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]   # joining days, non-decreasing
    cnt = 0
    for i in range(n):
        need = a[i] + d   # a junior of student i joined on day need or later
        # j = the first index after i with a[j] >= need (first true; n when there is none)
        lo, hi, j = i + 1, n - 1, n
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] >= need:
                j = mid
                hi = mid - 1
            else:
                lo = mid + 1
        cnt += n - j   # viz: pairs
    sys.stdout.write(str(cnt) + "\n")


main()
