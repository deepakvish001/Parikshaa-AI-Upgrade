import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # s holds days l..r, and s[k] is day l + k. index() finds the FIRST copy of a value;
        # index() on the reversed slice finds the LAST copy, counted from day r backwards.
        s = a[l - 1:r]
        mn, mx = min(s), max(s)
        p = l + s.index(mn)                                                    # viz: low
        t = r - s[::-1].index(mx)                                              # viz: high
        out.append(f"{p} {t}")
    sys.stdout.write("\n".join(out) + "\n")


main()
