import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    for i in range(1, n + 1):                # chart 1: every row is 1 2 ... n
        for j in range(1, n + 1):
            print(j, end="")
            if j < n:
                print(" ", end="")
        print()                              # viz: row1
    print()                                  # viz: blank
    for i in range(1, n + 1):                # chart 2: row i is i, n times
        for j in range(1, n + 1):
            print(i, end="")
            if j < n:
                print(" ", end="")
        print()                              # viz: row2


main()
