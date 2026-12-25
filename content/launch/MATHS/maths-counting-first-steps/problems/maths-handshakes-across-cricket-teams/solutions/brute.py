import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    k, u = data[0], data[1]
    size = data[2:]
    total = 0
    for i in range(k):
        for j in range(i + 1, k):
            total += size[i] * size[j]
        total += u * size[i]
    print(total)


main()
