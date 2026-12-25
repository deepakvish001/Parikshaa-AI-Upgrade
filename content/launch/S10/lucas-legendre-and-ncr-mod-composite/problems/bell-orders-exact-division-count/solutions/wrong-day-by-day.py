import sys


def main():
    data = sys.stdin.read().split()
    for t in range(int(data[0])):
        a, b, p = (int(x) for x in data[3 * t + 1:3 * t + 4])
        total = 0
        for day in range(a, b + 1):
            power = p
            while power <= day:
                total += day // power
                power *= p
        print(total)


main()
