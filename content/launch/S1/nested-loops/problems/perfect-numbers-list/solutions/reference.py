import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    count = 0
    for x in range(2, n + 1):
        total = 1
        d = 2
        while d * d <= x:
            if x % d == 0:
                total += d
                if d != x // d:
                    total += x // d
            d += 1
        if total == x:
            if count > 0:
                print(" ", end="")
            print(x, end="")                 # viz: found
            count += 1
    if count == 0:                           # viz: done
        print("NONE")
    else:
        print()


main()
