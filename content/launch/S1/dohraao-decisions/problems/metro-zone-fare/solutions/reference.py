import sys


def main():
    data = sys.stdin.read().split()
    n, k, s, e = (int(v) for v in data[:4])                 # viz: read
    zs = (s - 1) // k + 1                                   # viz: zs
    ze = (e - 1) // k + 1                                   # viz: ze
    crossed = abs(zs - ze)                                  # viz: crossed
    fare = 0 if s == e else 10 + 15 * crossed               # viz: fare
    print(fare)                                             # viz: print


main()
