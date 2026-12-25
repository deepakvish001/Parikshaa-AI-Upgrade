import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, k = data[0], data[1]
    sale = data[2:2 + n]
    for code in range(1, k + 1):
        if code not in sale:
            print(code)
            return
    print(0)


main()
