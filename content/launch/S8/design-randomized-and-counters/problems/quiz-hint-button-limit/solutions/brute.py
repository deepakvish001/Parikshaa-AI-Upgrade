import sys


def main():
    data = sys.stdin.read().split()
    k, window, q = int(data[0]), int(data[1]), int(data[2])
    given = []
    for i in range(q):
        player, t = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        used = len([1 for who, s in given if who == player and s > t - window])
        if used < k:
            given.append((player, t))
            print(1)
        else:
            print(0)


main()
