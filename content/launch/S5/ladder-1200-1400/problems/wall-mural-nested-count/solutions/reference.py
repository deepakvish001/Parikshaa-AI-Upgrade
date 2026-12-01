import sys


def merge_count(rs, pos, tmp, cnt, lo, hi):
    # Sort pos[lo:hi] by right end rs[...]. For every mural p in the left half, add to cnt[p]
    # how many murals of the right half (later in the l-order) have a right end <= rs[p].
    if hi - lo <= 1:
        return
    mid = (lo + hi) // 2
    merge_count(rs, pos, tmp, cnt, lo, mid)
    merge_count(rs, pos, tmp, cnt, mid, hi)
    i, j, k = lo, mid, lo
    while i < mid:
        if j < hi and rs[pos[j]] <= rs[pos[i]]:
            tmp[k] = pos[j]
            j += 1
        else:
            p = pos[i]
            left_r = rs[p]
            smaller = j - mid
            cnt[p] += smaller  # viz: take-left
            tmp[k] = p
            i += 1
        k += 1
    while j < hi:
        tmp[k] = pos[j]
        j += 1
        k += 1
    pos[lo:hi] = tmp[lo:hi]


def count_inside(l, r):
    n = len(l)
    # Sort by left end; on the same left end, the longer mural (bigger r) first.
    order = sorted(range(n), key=lambda i: (l[i], -r[i]))
    rs = [r[i] for i in order]
    cnt = [0] * n
    pos = list(range(n))
    tmp = [0] * n
    merge_count(rs, pos, tmp, cnt, 0, n)
    ans = [0] * n
    for p in range(n):
        ans[order[p]] = cnt[p]
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    l = [int(x) for x in data[1:2 * n + 1:2]]
    r = [int(x) for x in data[2:2 * n + 2:2]]
    sys.stdout.write("\n".join(map(str, count_inside(l, r))) + "\n")


main()
