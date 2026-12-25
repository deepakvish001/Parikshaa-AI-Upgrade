import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    a = data[1:]
    total = 0
    for i in range(len(a)):
        first, second = a[i], 0
        for j in range(i + 1, len(a)):
            x = a[j]
            if x >= first:
                first, second = x, first
            elif x > second:
                second = x
            total += second
    print(total)


main()
