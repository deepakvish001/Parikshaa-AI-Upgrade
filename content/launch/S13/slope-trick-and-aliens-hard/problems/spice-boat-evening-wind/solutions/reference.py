import sys
from bisect import bisect_left
from heapq import heappop, heappush


B = 1 << 18  # a kink is stored as position * B + weight


def take_one(heap):
    if heap[0] % B == 1:
        heappop(heap)
    else:
        heap[0] -= 1


def push(heap, position, weight):
    if weight > 0:
        heappush(heap, position * B + weight)


def meet(left, right, dl, dr, w, least):
    # The wind pushes the two arms into each other. Return the new least value.
    lv = rv = least
    ls = rs = 0
    lp = dl - left[0] // B
    rp = dr + right[0] // B
    while True:
        p = dl - left[0] // B if left else 0
        r = dr + right[0] // B if right else 0
        fp = lv + ls * (lp - p)
        fr = rv + rs * (r - rp)
        close = bool(left) and bool(right) and r - p < 2 * w
        if left and (fp <= rv + rs * (p + 2 * w - rp) or close and fp <= fr):
            ls += heappop(left) % B
            lv, lp = fp, p
        elif right and (close or fr <= lv + ls * (lp - r + 2 * w)):
            rs += heappop(right) % B
            rv, rp = fr, r
        else:
            break
    c = (lv - rv + ls * (lp + w) + rs * (rp - w)) // (ls + rs)
    low = lv + ls * (lp + w - c)
    high = rv + rs * (c + 1 + w - rp)
    mid = high - low
    dl += w
    dr -= w
    if mid >= 0:
        push(left, dl - c, ls)
        push(right, c - dr, mid)
        push(right, c + 1 - dr, rs - mid)
        return low
    push(left, dl - c, ls + mid)
    push(left, dl - c - 1, -mid)
    push(right, c + 1 - dr, rs)
    return high


def boat_costs(n, m, d, a, q, starts):
    # Return the best sure total for every start.
    left, right = [], []  # kinks of the falling arm (positions negated) and of the rising arm
    dl = dr = 0  # real position = stored position + shift
    least = 0
    for i in range(n - 1, -1, -1):
        x = a[i]
        p = dl - left[0] // B if left else x
        r = dr + right[0] // B if right else x
        if p > x:
            least += p - x
            take_one(left)
            push(right, p - dr, 1)
            push(left, dl - x, 2)
        elif r < x:
            least += x - r
            take_one(right)
            push(left, dl - r, 1)
            push(right, x - dr, 2)
        else:
            push(left, dl - x, 1)
            push(right, x - dr, 1)
        gap = dr + right[0] // B - (dl - left[0] // B)
        if gap < 2 * d[i]:
            least = meet(left, right, dl, dr, d[i], least)
        dl += d[i] - m[i]
        dr += m[i] - d[i]  # viz: day
    lpos, lsum, rpos, rsum = [], [(0, 0)], [], [(0, 0)]
    while left:
        code = heappop(left)
        p, weight = dl - code // B, code % B
        lpos.append(-p)
        lsum.append((lsum[-1][0] + weight, lsum[-1][1] + weight * p))
    while right:
        code = heappop(right)
        p, weight = dr + code // B, code % B
        rpos.append(p)
        rsum.append((rsum[-1][0] + weight, rsum[-1][1] + weight * p))
    answer = []
    for s in starts:
        lw, lt = lsum[bisect_left(lpos, -s)]
        rw, rt = rsum[bisect_left(rpos, s)]
        answer.append(least + lt - lw * s + rw * s - rt)
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    m = data[2:2 + 3 * n:3]
    d = data[3:2 + 3 * n:3]
    a = data[4:2 + 3 * n:3]
    starts = data[2 + 3 * n:2 + 3 * n + q]
    print(*boat_costs(n, m, d, a, q, starts), sep="\n")


main()
