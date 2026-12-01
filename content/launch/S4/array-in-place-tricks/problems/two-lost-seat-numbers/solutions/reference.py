import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    b = [int(x) for x in data[1:n - 1]]   # the n - 2 seats on the chart
    # XOR every seat 1..n and every seat on the chart: each listed seat cancels itself,
    # so only the 2 lost seats are left, XORed together.
    x = 0
    for k in range(1, n + 1):
        x ^= k
    for v in b:
        x ^= v
    both = x   # viz: both
    # The lost seats are different, so both != 0. Its lowest set bit is 1 in one lost seat
    # and 0 in the other: split every seat by that bit and XOR only one group.
    low = both & -both   # viz: bit
    g = 0
    for k in range(1, n + 1):
        if k & low:
            g ^= k   # viz: seat
    for v in b:
        if v & low:
            g ^= v   # viz: chart
    p = g
    q = both ^ g
    if p > q:
        p, q = q, p
    sys.stdout.write(f"{p} {q}\n")   # viz: found


main()
