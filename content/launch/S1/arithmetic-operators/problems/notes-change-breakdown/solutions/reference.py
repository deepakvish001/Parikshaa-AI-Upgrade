import sys


def main():
    data = sys.stdin.read().split()
    a = int(data[0])                        # viz: read
    n500 = a // 500
    r1 = a % 500                            # viz: fives
    n200 = r1 // 200
    r2 = r1 % 200                           # viz: twos
    n100 = r2 // 100
    left = r2 % 100                         # viz: ones
    print(n500, n200, n100, left)           # viz: print


main()
