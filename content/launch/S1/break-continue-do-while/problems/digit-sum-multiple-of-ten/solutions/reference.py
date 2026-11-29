import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    m = n
    while True:
        t = m
        s = 0
        while t > 0:
            s += t % 10
            t //= 10
        if s % 10 == 0:                      # viz: test
            break                            # viz: found
        m += 1                               # viz: next
    print(m)                                 # viz: print


main()
