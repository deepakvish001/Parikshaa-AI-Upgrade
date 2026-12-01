import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    ans = 0
    cand = a   # the masks that have every bit of ans so far
    kept = len(cand)
    top = max(a).bit_length() - 1   # no mask has a bit above this one (-1 if every mask is 0)
    for b in range(top, -1, -1):   # bits are numbered from 0, the lowest bit
        withb = [x for x in cand if (x >> b) & 1]
        if len(withb) >= 2:   # 2 candidates share bit b: it is worth more than all lower bits together
            cand = withb
            ans |= 1 << b
        kept = len(cand)   # viz: bit
    # every pair of candidates has AND exactly ans, and no other pair does
    pairs = kept * (kept - 1) // 2   # viz: count
    sys.stdout.write(f"{ans} {pairs}\n")


main()
