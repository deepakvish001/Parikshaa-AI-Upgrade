import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    qty, lane = d[2::2], d[3::2]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if lane[i] != lane[j] and (qty[i] + qty[j]) % k == 0:
                total += 1
    print(total)


main()
