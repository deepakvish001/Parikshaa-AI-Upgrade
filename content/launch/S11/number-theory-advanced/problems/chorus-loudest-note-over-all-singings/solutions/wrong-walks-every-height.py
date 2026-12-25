import sys


def main():
    data = sys.stdin.read().split()
    c = [int(v) for v in data[1:]]
    p = 1000000007
    every = 1
    for v in c:
        every = every * v % p
    total = 0
    for y in range(max(c)):
        product = 1
        for v in c:
            product = product * min(y, v) % p
        total = (total + every - product) % p
    print(total)


main()
