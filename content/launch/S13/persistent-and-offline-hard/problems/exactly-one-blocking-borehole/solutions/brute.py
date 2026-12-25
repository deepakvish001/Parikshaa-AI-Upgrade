import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    d = data[1:]
    total = 0
    for i in range(n):
        for j in range(i + 2, n):
            if d[i] < d[j]:
                total += sum(1 for k in range(i + 1, j) if d[i] < d[k] < d[j]) == 1
    print(total)


main()
