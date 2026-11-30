import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                    # viz: read
    total = 0
    t = n                               # work on a copy: n is needed at the end
    while t > 0:
        d = t % 10                      # viz: digit
        fact = 1                        # d! = 1 x 2 x ... x d, and 0! = 1 (the loop below does not run)
        for i in range(1, d + 1):
            fact = fact * i
        total = total + fact            # viz: add
        t = t // 10
    print("YES" if total == n else "NO")    # viz: print


main()
