import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    score = data[2:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if score[i] - score[j] == k:
                total += 1
    print(total)


main()
