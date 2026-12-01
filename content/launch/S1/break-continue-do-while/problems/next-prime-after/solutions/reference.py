import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    m = n + 1
    while True:
        is_prime = True
        d = 2
        while d * d <= m:
            if m % d == 0:
                is_prime = False             # viz: divisor
                break
            d += 1
        if is_prime:
            break                            # viz: found
        m += 1                               # viz: next
    print(m)                                 # viz: print


main()
