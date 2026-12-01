import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        # BUG: zig-zags over the tiles 1..k only, which makes k - 1 hops, not k
        p = []
        lo, hi = 1, k
        while lo <= hi:
            p.append(lo)
            lo += 1
            if lo <= hi:
                p.append(hi)
                hi -= 1
        for v in range(k + 1, n + 1):
            p.append(v)
        out.append(" ".join(map(str, p)))
    sys.stdout.write("\n".join(out) + "\n")


main()
