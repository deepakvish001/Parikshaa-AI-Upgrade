import sys


def main():
    # A different route to the same number: the sacks 1..i can only gain grain (it enters from sack i + 1 and never
    # leaves to the back), so some sack among them ends with at least ceil(P[i] / i) kilos. The answer is the largest
    # such bound over all i. Checked here against a slow "try every x from 0" on small inputs.
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    best, p = 0, 0
    for i in range(n):
        p += a[i]
        best = max(best, (p + i) // (i + 1))
    if max(a) <= 2000 and n <= 200:
        x = 0
        while True:
            carry = 0
            for i in range(n - 1, 0, -1):
                carry = max(0, a[i] + carry - x)
            if a[0] + carry <= x:
                break
            x += 1
        assert x == best, (x, best)
    print(best)


main()
