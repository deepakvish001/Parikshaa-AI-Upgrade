import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    for g in range(1, 6):
        for i in range(n):
            if int(data[2 + 2 * i]) == g:
                print(data[1 + 2 * i])


main()
