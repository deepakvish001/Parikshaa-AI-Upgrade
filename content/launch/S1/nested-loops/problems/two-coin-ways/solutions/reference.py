import sys


def main():
    data = sys.stdin.read().split()
    a = int(data[0])
    x = int(data[1])
    y = int(data[2])                         # viz: read
    count = 0
    p = 0
    while p * x <= a:
        rest = a - p * x
        if rest % y == 0:
            count += 1                       # viz: found
        p += 1
    print(count)                             # viz: print


main()
