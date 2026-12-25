import sys


def main():
    data = sys.stdin.read().split()
    n, r = int(data[0]), int(data[1])
    k = [int(x) for x in data[2:2 + r]]
    reached = [0] * r
    token = 0
    alive = 0
    while alive < n:
        token += 1
        for i in range(r):
            reached[i] += 1
            if reached[i] % k[i] == 0:
                break
        else:
            alive += 1
    print(token)


main()
