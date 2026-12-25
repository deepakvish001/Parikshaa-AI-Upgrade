import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    files = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    total = 0
    for j in range(n):
        for i in range(j):
            if files[i][0] < files[j][0] and files[i][1] <= files[j][1]:
                for k in range(j + 1, n):
                    if files[j][0] < files[k][0] and files[j][1] <= files[k][1]:
                        total += 1
    print(total)


main()
