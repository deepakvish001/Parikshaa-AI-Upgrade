import sys

MOD = 1000000007


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                     # viz: read
    a = 0          # F(i)
    b = 1          # F(i + 1)
    i = 0
    while i < n:
        c = (a + b) % MOD
        a = b
        b = c
        i = i + 1                        # viz: round
    print(a)                             # viz: print


main()
