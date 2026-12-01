import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                     # viz: read
    rounds = 0
    while n >= 10:                       # outer loop: one round per digit sum
        s = 0
        while n > 0:                     # inner loop: add up the digits of n
            s = s + n % 10
            n = n // 10
        n = s
        rounds = rounds + 1              # viz: round
    print(rounds, n)                     # viz: print


main()
