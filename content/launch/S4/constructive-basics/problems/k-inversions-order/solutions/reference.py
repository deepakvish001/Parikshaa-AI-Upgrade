import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for c in range(t):
        n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        if k > n * (n - 1) // 2:  # even the reversed line has only n(n-1)/2 pairs
            out.append("-1")                                     # viz: none
            continue
        line = []
        m = n      # the values not placed yet are exactly 1..m
        rest = k   # pairs still needed
        while m > 0 and rest >= m - 1:
            rest -= m - 1          # m is bigger than all m - 1 values left
            line.append(m)                                       # viz: big
            m -= 1
        if m > 0:
            # rest < m - 1: the value rest + 1 has exactly rest smaller values after it
            line.append(rest + 1)                                # viz: pivot
            line.extend(v for v in range(1, m + 1) if v != rest + 1)
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
