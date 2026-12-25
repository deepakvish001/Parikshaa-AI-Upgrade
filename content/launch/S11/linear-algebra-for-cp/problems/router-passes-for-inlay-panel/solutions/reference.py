import sys


def router_passes(panel):
    n, m = len(panel), len(panel[0])
    pivots = {}
    patterns = []
    member = [0] * n
    for i in range(n):
        v = int(panel[i], 2)
        used = 0
        while v and v.bit_length() in pivots:
            u, k = pivots[v.bit_length()]
            v ^= u  # viz: reduce
            used ^= 1 << k
        if v:
            k = len(patterns)
            pivots[v.bit_length()] = (v, k)
            patterns.append(format(v, "0%db" % m))  # viz: keep
            used |= 1 << k
        member[i] = used
    passes = []
    for k in range(len(patterns)):
        rows = "".join("1" if member[r] >> k & 1 else "0" for r in range(n))
        passes.append((rows, patterns[k]))
    return passes


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    passes = router_passes(data[2:2 + n])
    print(len(passes))
    for rows, cols in passes:
        print(rows, cols)


main()
