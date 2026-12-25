import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        l, r, d = (int(x) for x in data[1 + 3 * i:4 + 3 * i])
        print(sum(k * k * k for k in range(l, r + 1) if k % d))


main()
