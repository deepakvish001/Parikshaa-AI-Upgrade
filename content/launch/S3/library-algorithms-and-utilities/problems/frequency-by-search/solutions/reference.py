import sys
from bisect import bisect_left, bisect_right

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]
    a.sort()                                                                   # viz: sort
    pos = 2 + n
    for _ in range(q):
        x, y = int(data[pos]), int(data[pos + 1])
        pos += 2
        # In a sorted list all copies of x form 1 block: from bisect_left to bisect_right.
        # This pair of searches is C++ equal_range.
        cx = bisect_right(a, x) - bisect_left(a, x)
        cy = bisect_right(a, y) - bisect_left(a, y)
        out.append(f"{cx + cy} {'YES' if cx > cy else 'NO'}")                  # viz: ask
    sys.stdout.write("\n".join(out) + "\n")


main()
