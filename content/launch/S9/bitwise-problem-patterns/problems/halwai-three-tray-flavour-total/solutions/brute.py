import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    values = [int(x) for x in data[1:]]
    a, b, c = values[:n], values[n:2 * n], values[2 * n:]
    total = 0
    for x in a:
        for y in b:
            for z in c:
                total += (x | y) & z
    print(total % 1000000007)


main()
