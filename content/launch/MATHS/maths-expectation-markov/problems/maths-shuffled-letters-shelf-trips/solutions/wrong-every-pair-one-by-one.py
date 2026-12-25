import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:n + 1]]
    differ = 0
    for i in range(n):
        for j in range(i + 1, n):
            if v[i] != v[j]:
                differ += 1
    p = n + 2 * differ
    a, b = p, n
    while b:
        a, b = b, a % b
    print(p // a, n // a)


main()
