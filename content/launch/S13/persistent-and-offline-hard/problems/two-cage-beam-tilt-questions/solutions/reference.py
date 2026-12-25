import sys


def smallest_tilt(n, k, w, plans):
    # w[0..n-1] are the weights, plans holds (l, r, x). Return the list of answers.
    size = 2 * k + 1
    row = (1 << size) - 1
    full = (1 << (size * size)) - 1
    same = sum(1 << (s * size + s) for s in range(size))
    nearest = sorted(range(size), key=lambda s: abs(s - k))
    answer = [-1] * len(plans)
    parts = [(0, n, list(range(len(plans))))]
    while parts:
        lo, hi, ids = parts.pop()
        if not ids:
            continue
        cut = (lo + hi) // 2
        here = []
        left = []
        right = []
        for j in ids:
            if plans[j][1] < cut:
                left.append(j)
            elif plans[j][0] - 1 > cut:
                right.append(j)
            else:
                here.append(j)
        parts.append((cut + 1, hi, right))
        parts.append((lo, cut - 1, left))
        # reach[p - lo]: size rows of size bits; row s holds the tilts at the cut joined with tilt s at point p
        reach = [same] * (hi - lo + 1)
        now = same
        for p in range(cut - 1, lo - 1, -1):
            shift = w[p] * size
            now = ((now << shift) | (now >> shift)) & full  # viz: left
            reach[p - lo] = now
        now = same
        for p in range(cut + 1, hi + 1):
            shift = w[p - 1] * size
            now = ((now << shift) | (now >> shift)) & full  # viz: right
            reach[p - lo] = now
        for j in here:
            l, r, x = plans[j]
            start = (reach[l - 1 - lo] >> ((x + k) * size)) & row
            if start:
                end = reach[r - lo]
                for s in nearest:
                    if (end >> (s * size)) & start:
                        answer[j] = abs(s - k)
                        break
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q, k = data[:3]
    w = data[3:3 + n]
    rest = data[3 + n:]
    plans = list(zip(rest[0::3], rest[1::3], rest[2::3]))
    print("\n".join(map(str, smallest_tilt(n, k, w, plans))))


main()
