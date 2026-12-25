import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    water = [0] * n
    mark = [int(c) for c in data[2]]
    painted = [0] * n
    at = 3
    for _ in range(q):
        l, r = int(data[at + 1]), int(data[at + 2])
        if data[at] == "1":
            v = int(data[at + 3])
            for i in range(l - 1, r):
                water[i] += v
                if water[i] > mark[i]:
                    mark[i] = water[i]
                    painted[i] += 1
            at += 4
        else:
            print(sum(painted[l - 1:r]))
            at += 3


main()
