import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    for size in range(n + 1):
        for start in range(n - size + 1):
            rest = a[:start] + a[start + size:]
            if all(x <= y for x, y in zip(rest, rest[1:])):
                print(size)
                return


main()
