import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    rating = [0] + [int(x) for x in data[2:2 + n]]   # rating[1..n]
    # sufmin[i] = min(rating[i..n]); it never decreases as i grows
    sufmin = [0] * (n + 2)
    sufmin[n] = rating[n]
    for i in range(n - 1, 0, -1):
        sufmin[i] = min(rating[i], sufmin[i + 1])   # viz: suffix
    out = []
    pos = 2 + n
    for _ in range(q):
        t = int(data[pos])
        pos += 1
        # first i with sufmin[i] >= t, closed template; -1 if there is none
        lo, hi, ans = 1, n, -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if sufmin[mid] >= t:
                ans = mid
                hi = mid - 1
            else:
                lo = mid + 1
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
