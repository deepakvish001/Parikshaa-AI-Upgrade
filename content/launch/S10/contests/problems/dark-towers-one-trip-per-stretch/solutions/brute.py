import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    lamp = [ch == "1" for ch in data[2]]
    at = 3
    for _ in range(q):
        if data[at] == "1":
            i = int(data[at + 1]) - 1
            lamp[i] = not lamp[i]
            at += 2
        else:
            l, r = int(data[at + 1]) - 1, int(data[at + 2])
            trips = 0
            before = False
            for i in range(l, r):
                if lamp[i] and not before:
                    trips += 1
                before = lamp[i]
            print(trips)
            at += 3


main()
