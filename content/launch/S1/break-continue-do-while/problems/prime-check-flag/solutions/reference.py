import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                 # viz: read
    is_prime = True                  # viz: flag
    if n == 1:
        is_prime = False             # 1 is not prime
    d = 2
    while d * d <= n:
        if n % d == 0:               # viz: try
            is_prime = False         # viz: found
            break
        d += 1
    if is_prime:
        print("PRIME")               # viz: print
    else:
        print("NOT PRIME")           # viz: print


main()
