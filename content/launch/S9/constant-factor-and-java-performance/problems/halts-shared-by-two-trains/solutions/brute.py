import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, q = data[0], data[1]
    at = 2
    trains = []
    for _ in range(m):
        k = data[at]
        trains.append(data[at + 1:at + 1 + k])
        at += k + 1
    for _ in range(q):
        first, second = trains[data[at] - 1], trains[data[at + 1] - 1]
        at += 2
        count = 0
        for s in first:
            for t in second:
                if s == t:
                    count += 1
        print(count)


main()
