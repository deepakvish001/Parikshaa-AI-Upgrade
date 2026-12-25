import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    names = data[2:2 + n]
    rest = data[2 + n:]
    for k in range(q):
        i, j = int(rest[2 * k]), int(rest[2 * k + 1])
        pick = j if len(names[j - 1]) > len(names[i - 1]) else i
        print(pick, names[pick - 1])


main()
