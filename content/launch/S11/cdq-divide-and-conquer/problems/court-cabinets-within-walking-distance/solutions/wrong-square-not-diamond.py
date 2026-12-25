import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    files = []
    at = 1
    for _ in range(data[0]):
        if data[at] == 1:
            files.append((data[at + 1], data[at + 2]))
            at += 3
        else:
            x, y, d = data[at + 1:at + 4]
            at += 4
            print(sum(1 for a, b in files if max(abs(x - a), abs(y - b)) <= d))


main()
