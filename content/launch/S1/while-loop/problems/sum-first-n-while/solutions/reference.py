import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    total = 0
    i = 1                       # viz: start
    while i <= n:
        total = total + i       # viz: add
        i = i + 1               # viz: next
    print(total)                # viz: print


main()
