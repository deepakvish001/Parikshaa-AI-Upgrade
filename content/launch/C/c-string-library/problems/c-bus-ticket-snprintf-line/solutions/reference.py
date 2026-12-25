import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        size, seat, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        name = data[at + 3]
        stops = data[at + 4:at + 4 + k]
        at += 4 + k
        text = "%02d %s: %s" % (seat, name, ">".join(stops))
        print("%d [%s] %s" % (len(text), text[:size - 1], "full" if len(text) < size else "cut"))


main()
