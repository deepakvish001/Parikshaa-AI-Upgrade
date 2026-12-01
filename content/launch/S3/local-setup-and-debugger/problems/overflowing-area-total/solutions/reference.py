import sys
from bisect import bisect_left

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # pre[i] is the total area of fields 1..i. Python ints never overflow, but in C++ and Java
    # an area reaches 10^18 and a total 4 * 10^18: both need 64 bits.
    pre = [0] * (n + 1)
    areas = []
    for i in range(1, n + 1):
        w, h = int(data[2 * i]), int(data[2 * i + 1])
        area = w * h
        areas.append(area)
        pre[i] = pre[i - 1] + area                                             # viz: area
    # Sorted areas: the fields with area >= A are the ones from bisect_left(S, A) to the end.
    S = sorted(areas)
    p = 2 * n + 2
    for _ in range(q):
        if data[p] == b"1":
            l, r = int(data[p + 1]), int(data[p + 2])
            p += 3
            ans = pre[r] - pre[l - 1]                                          # viz: sum
        else:
            A = int(data[p + 1])
            p += 2
            ans = n - bisect_left(S, A)                                        # viz: count
        out.append(str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()
