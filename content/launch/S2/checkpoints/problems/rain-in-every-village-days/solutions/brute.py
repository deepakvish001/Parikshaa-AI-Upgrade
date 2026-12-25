import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    total = 0
    for j in range(c):
        column = [data[2 + i * c + j] for i in range(r)]
        if min(column) > 0:
            total += 1
    print(total)


main()
