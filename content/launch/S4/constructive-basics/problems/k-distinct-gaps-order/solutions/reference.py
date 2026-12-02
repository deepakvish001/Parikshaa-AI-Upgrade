import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        # zig-zag over the tiles 1..k+1: 1, k+1, 2, k, ... gives the hops k, k-1, ..., 1
        p = []
        lo, hi = 1, k + 1
        while lo <= hi:
            p.append(lo)   # viz: low
            lo += 1
            if lo <= hi:
                p.append(hi)   # viz: high
                hi -= 1
        # the tiles k+2..n in order: every new hop is 1, which is already used
        for v in range(k + 2, n + 1):
            p.append(v)   # viz: rest
        out.append(" ".join(map(str, p)))
    sys.stdout.write("\n".join(out) + "\n")


main()
