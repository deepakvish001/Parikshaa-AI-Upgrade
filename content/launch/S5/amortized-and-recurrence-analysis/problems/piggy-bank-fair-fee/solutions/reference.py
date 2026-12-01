import sys
from math import gcd


def fair_fee(n, c, f):
    # Smallest fee P with P * i >= S(i) (the real cost of the first i pushes) for every i <= n,
    # as a reduced fraction (num, den). Between growths S(i) / i only falls, and at the growth
    # pushes it only rises, so the answer is S(i) / i at the LAST growth push (or 1 if none).
    num, den = 1, 1
    cap = c
    copies = 0
    while cap <= n - 1:
        # push number cap + 1 finds the array full: it copies cap tokens, then writes its own
        copies += cap
        i = cap + 1
        spent = i + copies
        num, den = spent, i  # viz: grow
        if cap > (n - 1) // f:
            break  # the next capacity would be above n - 1 (and cap * f might overflow)
        cap *= f
    g = gcd(num, den)
    num, den = num // g, den // g
    return num, den  # viz: fee


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n, c, f = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
        p, r = fair_fee(n, c, f)
        out.append("%d/%d" % (p, r))
    sys.stdout.write("\n".join(out) + "\n")


main()
