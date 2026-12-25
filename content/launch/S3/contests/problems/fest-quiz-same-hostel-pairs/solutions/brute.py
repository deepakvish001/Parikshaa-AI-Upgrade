import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    who = [(data[2 * i + 1], data[2 * i + 2]) for i in range(n)]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if who[i][0] == who[j][0] and who[i][1] != who[j][1]:
                total += 1
    print(total)


main()
