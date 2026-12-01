import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                # viz: read
    x = 1
    count = 0                       # viz: start
    while x <= n:
        x = 2 * x + 1               # viz: grow
        count = count + 1           # viz: count
    print(x, count)                 # viz: print


main()
