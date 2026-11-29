import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                    # viz: read
    k = 0                               # pass 1: count the digits, on a copy
    t = n
    while t > 0:
        k = k + 1
        t = t // 10                     # viz: count
    p = 1                               # p = 10^(k-1), the place of the first digit
    for i in range(1, k):
        p = p * 10                      # viz: place
    if k == 1:
        ans = n                         # 1 digit: first and last are the same digit
    else:
        first = n // p
        last = n % 10
        middle = (n % p) // 10          # viz: parts
        ans = last * p + middle * 10 + first    # viz: swap
    print(ans)                          # viz: print


main()
