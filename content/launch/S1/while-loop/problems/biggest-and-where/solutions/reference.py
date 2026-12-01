import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    best = int(data[1])                  # viz: first
    where = 1
    i = 2
    while i <= n:
        x = int(data[i])
        if x > best:
            best = x
            where = i                    # viz: better
        i = i + 1                        # viz: next
    print(best, where)                   # viz: print


main()
