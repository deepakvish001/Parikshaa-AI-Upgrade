import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    total = 0
    for start in range(len(a)):
        value = 0
        for level in a[start:]:
            value += 1 << level
            total += bin(value).count("1")
    print(total)


main()
