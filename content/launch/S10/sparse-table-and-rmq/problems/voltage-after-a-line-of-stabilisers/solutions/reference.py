import sys


def clamp(x, lo, hi):
    return lo if x < lo else hi if x > hi else x


def join_boxes(first, second):
    d1, lo1, hi1 = first
    d2, lo2, hi2 = second
    return d1 + d2, clamp(lo1 + d2, lo2, hi2), clamp(hi1 + d2, lo2, hi2)


def final_voltage(boxes, queries):
    # boxes holds (d, lo, hi), queries holds (l, r, v) with l, r 1-based. Return a list of voltages.
    table = [boxes]
    half = 1
    while 2 * half <= len(boxes):
        prev = table[-1]
        table.append(list(map(join_boxes, prev, prev[half:])))
        half *= 2
    out = []
    for l, r, v in queries:
        at, left = l - 1, r - l + 1
        while left:
            k = left.bit_length() - 1
            d, lo, hi = table[k][at]
            v = clamp(v + d, lo, hi)
            at += 1 << k
            left -= 1 << k
        out.append(v)  # viz: ans
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    boxes = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    start = 2 + 3 * n
    queries = [tuple(data[start + 3 * i:start + 3 + 3 * i]) for i in range(q)]
    print("\n".join(map(str, final_voltage(boxes, queries))))


main()
