import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, q = data[0], data[1]
    for day in data[2:2 + q]:
        r, s = divmod(day, m)
        print(r, s)


main()
