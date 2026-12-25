import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    degree = [0] * (n + 1)
    for x in data[2:]:
        degree[int(x)] += 1
    odd = sum(d % 2 for d in degree)
    even = n - odd
    if odd == 0:
        print(n * (n - 1) // 2)
    elif odd == 2:
        print(n * (n - 1) // 2 - even * (even - 1) // 2)
    elif odd == 4:
        print(6)
    else:
        print(0)


main()
