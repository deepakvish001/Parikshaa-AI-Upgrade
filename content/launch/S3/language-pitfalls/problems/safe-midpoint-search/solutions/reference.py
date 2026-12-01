import sys

# For every question we binary search the side x in [1, n]: 1^e = 1 <= n always holds, and the
# answer is never above n. The 2 safe forms are the point of this problem. The middle is
# lo + (hi - lo + 1) // 2, so lo + hi is never formed (in C++ and Java it can pass 2^63 - 1). And
# x^e <= n is tested as x <= n (a row), x <= n // x (a square) or x <= n // x // x (a cube), so no
# product is formed. For e = 1 the answer is n itself, and lo climbs all the way up to it.
out = []


def side(n, e):
    lo, hi = 1, n
    while lo < hi:
        mid = lo + (hi - lo + 1) // 2
        fits = mid <= (n if e == 1 else n // mid if e == 2 else n // mid // mid)    # viz: probe
        if fits:
            lo = mid
        else:
            hi = mid - 1
    return lo


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    for i in range(q):
        n = int(data[1 + 2 * i])
        e = int(data[2 + 2 * i])
        x = side(n, e)
        out.append(str(x))                                                          # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
