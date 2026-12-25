import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    values = []
    for i in range(n):
        for j in range(i + 1, n):
            values.append(a[i] ^ a[j])
    values.sort(reverse=True)
    print(sum(values[:k]))


main()
