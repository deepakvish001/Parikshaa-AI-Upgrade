import sys


def main():
    data = sys.stdin.read().split()
    n, q, page = int(data[0]), int(data[1]), data[2]
    for k in range(q):
        a, b, m = map(int, data[3 + 3 * k: 6 + 3 * k])
        x = page[a - 1:a + m]
        y = page[b - 1:b - 1 + m]
        print(sum(1 for i in range(m + 1) if x[:i] + x[i + 1:] == y))


main()
