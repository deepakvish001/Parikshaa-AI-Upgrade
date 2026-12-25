import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    files = []
    at = 1
    j = 1
    while j < len(data):
        if data[j] == 1:
            files.append((data[j + 1], data[j + 2]))
            j += 3
        else:
            j += 4
    for _ in range(data[0]):
        if data[at] == 1:
            at += 3
        else:
            x, y, d = data[at + 1:at + 4]
            at += 4
            print(sum(1 for a, b in files if abs(x - a) + abs(y - b) <= d))


main()
