import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    m = n + 1                           # viz: start
    found = False
    while not found:
        t = m
        rev = 0
        while t > 0:
            rev = rev * 10 + t % 10     # viz: rev
            t = t // 10
        if rev == m:
            found = True                # viz: found
        else:
            m = m + 1                   # viz: next
    print(m)                            # viz: print


main()
