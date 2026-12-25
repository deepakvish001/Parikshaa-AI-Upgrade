import sys


def main():
    import sys
    it = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(it)):
        stock = next(it)
        refused = 0
        for _ in range(next(it)):
            m = next(it)
            if m >= 0 or stock >= -m:
                stock += m
            else:
                refused += 1
        print(stock, refused)
main()
