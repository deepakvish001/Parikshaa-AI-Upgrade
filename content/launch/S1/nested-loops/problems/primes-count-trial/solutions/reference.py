import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    count = 0
    for x in range(2, n + 1):
        is_prime = True
        d = 2
        while d * d <= x:
            if x % d == 0:
                is_prime = False             # viz: divisor
                break
            d += 1
        if is_prime:
            count += 1                       # viz: prime
    print(count)                             # viz: print


main()
