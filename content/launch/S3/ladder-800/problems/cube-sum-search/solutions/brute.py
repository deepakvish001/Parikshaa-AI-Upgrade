import sys

# Try every pair 1 <= a <= b with a^3 + b^3 <= x and count the pairs that hit x.
# Only for small x: about (x^(1/3))^2 / 2 pairs.


def count(x):
    c = 0
    a = 1
    while a ** 3 + a ** 3 <= x:
        b = a
        while a ** 3 + b ** 3 <= x:
            if a ** 3 + b ** 3 == x:
                c += 1
            b += 1
        a += 1
    return c


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for i in range(1, t + 1):
        x = int(data[i])
        if x > 10 ** 9:
            sys.exit("brute: x is too big")
        out.append(str(count(x)))
    print("\n".join(out))


main()
