import sys
from bisect import bisect_left

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    for j in range(q):
        x = int(data[2 + n + j])
        p = bisect_left(a, x)  # first index with a[p] >= x; n if every score is below x
        if p < n and a[p] == x:
            out.append(f"{p} YES")                                             # viz: hit
        else:
            out.append(f"{p} NO")                                              # viz: miss
    sys.stdout.write("\n".join(out) + "\n")


main()
