import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, e, w = data[0], data[1], data[2:]
    good = 0
    for left in range(n):
        for right in range(left, n):
            effort = 0
            for i in range(left, right + 1):
                for j in range(i + 1, right + 1):
                    if w[i] > w[j]:
                        effort += w[j]
            if effort <= e:
                good += 1
    print(good)


main()
