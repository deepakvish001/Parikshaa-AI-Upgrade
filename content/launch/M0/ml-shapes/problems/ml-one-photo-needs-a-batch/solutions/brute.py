import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        h, w = int(data[at]), int(data[at + 1])
        at += 2
        photo = []
        for _ in range(h):
            photo.append([int(x) for x in data[at:at + w]])
            at += w
        darkest = min(min(row) for row in photo)
        print(h, w)
        print(" ".join(str(x - darkest) for row in photo for x in row))


main()
