import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, D = data[0], data[1], data[2]
    w = data[3:3 + n]
    for k in range(q):
        l = data[3 + n + 2 * k]
        r = data[4 + n + 2 * k]
        clear = 0
        for i in range(l - 1, r):
            if all(i == j or abs(w[i] - w[j]) > D for j in range(l - 1, r)):
                clear += 1
        print(clear)


main()
