import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                          # viz: read-t
    pos = 1
    for _ in range(t):
        n = int(data[pos])                    # viz: read-n
        pos += 1
        g = int(data[pos])                    # the gcd of 1 number is the number itself
        pos += 1
        for i in range(n - 1):
            x = int(data[pos])
            pos += 1
            a, b = g, x
            while b > 0:                      # Euclid: gcd(a, b) = gcd(b, a % b)
                a, b = b, a % b
            g = a                             # viz: fold
        print(g)                              # viz: answer


main()
