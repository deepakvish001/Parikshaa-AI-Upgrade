import sys


def main():
    data = sys.stdin.read().split()
    n, m, d = int(data[0]), int(data[1]), int(data[2])
    bill = [int(x) for x in data[3:]]
    pairs = 0
    for i in range(n):
        for j in range(i + 1, min(n, i + d + 1)):
            if (bill[i] + bill[j]) % m == 0:
                pairs += 1
    print(pairs)


main()
