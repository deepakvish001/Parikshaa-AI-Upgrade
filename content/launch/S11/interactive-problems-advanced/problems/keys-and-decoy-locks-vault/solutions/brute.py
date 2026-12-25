import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    keys = data[2:2 + n]
    locks = data[2 + n:2 + n + m]
    where = {}
    for j in range(m):
        where[locks[j]] = j + 1
    print(*[where[k] for k in keys])


main()
