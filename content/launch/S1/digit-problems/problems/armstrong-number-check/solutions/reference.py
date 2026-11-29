import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                # viz: read
    # pass 1: count the digits on a copy, because the loop destroys the number it works on
    t = n
    k = 0
    while t > 0:
        k = k + 1
        t = t // 10
    # pass 2: add each digit to the power k, again on a fresh copy
    t = n                           # viz: copy
    total = 0
    while t > 0:
        d = t % 10
        p = 1
        for i in range(k):
            p = p * d               # d to the power k by repeated multiplying, no pow()
        total = total + p           # viz: add
        t = t // 10
    if total == n:
        answer = "YES"
    else:
        answer = "NO"
    print(answer)                   # viz: print


main()
