import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        k = data[at]
        at += 1
        done = 0
        for i in range(k):
            if data[at + 2 * i + 1] >= data[at + 2 * i]:
                done += 1
        at += 2 * k
        if k == 0:
            print("empty")
        elif done == k:
            print("full")
        elif done:
            print("part")
        else:
            print("none")


main()
