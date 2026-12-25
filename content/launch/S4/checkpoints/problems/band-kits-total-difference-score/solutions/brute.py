import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    w = data[2:2 + m]
    kit = data[2 + m:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            x = kit[i] ^ kit[j]
            for b in range(m):
                if x >> b & 1:
                    total += w[b]
    print(total)


main()
