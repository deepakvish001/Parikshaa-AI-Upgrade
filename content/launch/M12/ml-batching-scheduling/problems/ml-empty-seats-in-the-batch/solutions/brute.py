import sys


def share(lengths, b):
    empty = 0
    slots = 0
    batch = []
    for i, size in enumerate(lengths):
        batch.append(size)
        if len(batch) == b or i == len(lengths) - 1:
            longest = max(batch)
            for one in batch:
                empty += longest - one
                slots += longest
            batch = []
    return empty / slots


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b = int(data[at]), int(data[at + 1])
        at += 2
        lengths = [int(x) for x in data[at:at + n]]
        at += n
        print("%.6f %.6f" % (share(lengths, b), share(sorted(lengths), b)))


main()
