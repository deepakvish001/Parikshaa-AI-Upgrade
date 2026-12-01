import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                              # viz: read
    total = 0
    i = 1
    while i * i <= n:
        if n % i == 0:
            total += i                            # viz: small
            if i != n // i:
                total += n // i                   # viz: big
        i += 1
    total -= n                                    # viz: remove
    print("PERFECT" if total == n else "NOT PERFECT")   # viz: print


main()
