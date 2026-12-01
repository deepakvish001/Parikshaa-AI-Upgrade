import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    halls = sorted((int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n))   # by capacity
    cap = [h[0] for h in halls]
    rent = [h[1] for h in halls]
    # suf[i] = the smallest rent among the halls i, i + 1, ..., n - 1 (all at least as big as hall i)
    suf = [0] * n
    for i in range(n - 1, -1, -1):
        suf[i] = rent[i] if i == n - 1 else min(rent[i], suf[i + 1])   # viz: suffix
    out = []
    for j in range(q):
        g = int(data[2 + 2 * n + j])
        # first true of "cap[i] >= g": the smallest hall that fits g guests
        lo, hi = 0, n - 1
        idx = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if cap[mid] >= g:
                idx = mid
                hi = mid - 1
            else:
                lo = mid + 1
        ans = suf[idx] if idx >= 0 else -1
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
