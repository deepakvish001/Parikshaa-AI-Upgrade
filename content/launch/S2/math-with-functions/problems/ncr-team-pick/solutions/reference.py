import sys


def ncr(n, r):
    # C(n, r) = C(n, n - r), so take the smaller r.
    if r > n - r:
        r = n - r
    c = 1
    for i in range(r):
        # After this line c is C(n, i + 1), always a whole number.
        c = c * (n - i) // (i + 1)  # viz: step
    return c


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        n, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        answer = ncr(n, r)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
