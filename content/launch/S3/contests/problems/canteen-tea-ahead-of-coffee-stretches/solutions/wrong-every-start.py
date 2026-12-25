import sys


def main():
    data = sys.stdin.read().split()
    n, k, sales = int(data[0]), int(data[1]), data[2]
    total = 0
    for i in range(n):
        lead = 0
        for j in range(i, n):
            lead += {"T": 1, "C": -1, "S": 0}[sales[j]]
            if lead >= k:
                total += 1
    print(total)


main()
