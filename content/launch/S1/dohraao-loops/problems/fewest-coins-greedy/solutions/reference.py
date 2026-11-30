import sys


def main():
    data = sys.stdin.read().split()
    a = int(data[0])                          # viz: read
    count = 0
    for k in range(1, 11):
        if k == 1:
            d = 2000
        elif k == 2:
            d = 500
        elif k == 3:
            d = 200
        elif k == 4:
            d = 100
        elif k == 5:
            d = 50
        elif k == 6:
            d = 20
        elif k == 7:
            d = 10
        elif k == 8:
            d = 5
        elif k == 9:
            d = 2
        else:
            d = 1
        count += a // d
        a = a % d                             # viz: take
    print(count)                              # viz: print


main()
