import sys

MOD = 1000000007


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        a, b, c = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
        e = b ** c   # the exact exponent; fine while b^c is small
        out.append(pow(a, e, MOD))   # Python defines 0 ** 0 = 1, as the statement does
    print("\n".join(map(str, out)))


main()
