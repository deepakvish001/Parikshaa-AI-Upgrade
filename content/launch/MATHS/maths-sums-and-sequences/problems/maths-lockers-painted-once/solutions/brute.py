import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    for i in range(t):
        low, high, a, b = (int(x) for x in data[1 + 4 * i:5 + 4 * i])
        total = 0
        for x in range(low, high + 1):
            if (x % a == 0) != (x % b == 0):
                total += x
        print(total)


main()
