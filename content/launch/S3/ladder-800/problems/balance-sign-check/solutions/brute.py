import sys

# Plain check from the definition: the remainder is the q in 0..m-1 with bal - q divisible by m.
# For a small m it tries every q from 0 to m - 1; for a large m it takes q = x - m * floor(x / m)
# and checks the definition. It never uses % on a negative number.


def remainder(x, m):
    if m <= 1000:
        for cand in range(m):
            if (x - cand) // m * m == x - cand:
                return cand
        raise AssertionError
    q = x - m * (x // m)
    assert 0 <= q < m and (x - q) // m * m == x - q
    return q


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m, r = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        bal = 0
        lucky = 0
        for i in range(n):
            bal += int(data[pos + i])
            if remainder(bal, m) == r:
                lucky += 1
        pos += n
        out.append(str(lucky))
    print("\n".join(out))


main()
