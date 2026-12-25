import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for c in range(int(data[0])):
        l, r, k, m = map(int, data[1 + 4 * c:5 + 4 * c])
        inside = 0
        first = l + (-l % k)
        x = first
        while x <= r:
            inside += 1
            x += k
        left = (l - 1) - (l - 1) % k
        right = (r + 1) + (-(r + 1) % k)
        cost, lo, hi = 0, l, r
        while inside < m:
            if lo - left <= right - hi:
                cost += lo - left
                lo = left
                left -= k
            else:
                cost += right - hi
                hi = right
                right += k
            inside += 1
        out.append(cost)
    print("\n".join(map(str, out)))


main()
