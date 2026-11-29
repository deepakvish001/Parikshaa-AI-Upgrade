import sys


def main():
    tokens = iter(sys.stdin.read().split())
    total = 0
    count = 0
    x = int(next(tokens))           # viz: read
    while x != 0:
        total += x
        count += 1                  # viz: add
        x = int(next(tokens))       # viz: next
    print(total, count)             # viz: print


main()
