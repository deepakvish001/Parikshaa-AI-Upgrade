import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    print(max((L // w) * p for w, p in zip(data[2::2], data[3::2])))


main()
