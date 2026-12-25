import sys

sys.setrecursionlimit(10000)


def red_prefix(k, p):
    # Number of R beads among the first p beads of N(k), for 0 <= p <= 2^k - 1.
    # N(k) = N(k - 1) + "G" + flip(N(k - 1)); one call per level, at most 60 deep.
    if k == 1:
        res = p  # viz: base
        return res
    mid = 1 << (k - 1)  # the middle bead, always G
    if p < mid:
        # Leap of faith: the first p beads all lie in the copy of N(k - 1).
        res = red_prefix(k - 1, p)  # viz: left
        return res
    # The first q beads of flip(N(k - 1)) are its last q beads, mirrored and with R and G swapped.
    # Their R count is q - (R in the last q beads of N(k - 1)), and the R of N(k - 1) cancel:
    # answer = q + red_prefix(k - 1, (2^(k - 1) - 1) - q) = q + red_prefix(k - 1, 2^k - 1 - p).
    q = p - mid
    back = int(2.0 ** k - 1 - p)
    back = max(0, min(back, mid - 1))
    sub = red_prefix(k - 1, back)
    res = q + sub  # viz: right
    return res


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for i in range(t):
        k = int(data[1 + 2 * i])
        p = int(data[2 + 2 * i])
        out.append(str(red_prefix(k, p)))
    sys.stdout.write("\n".join(out) + "\n")


main()
