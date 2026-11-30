import sys


def main():
    data = sys.stdin.read().split()
    a, b, c = int(data[0]), int(data[1]), int(data[2])   # viz: read
    if (b < a and a < c) or (c < a and a < b):           # viz: check-a
        ans = a
    elif (a < b and b < c) or (c < b and b < a):         # viz: check-b
        ans = b
    else:
        ans = c
    print(ans)                                           # viz: print


main()
