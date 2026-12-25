import sys


def main():
    data = sys.stdin.read().split()
    a = [int(t) for t in data[1:]]
    limit = 1
    while limit <= max(a):
        limit *= 2
    for x in range(limit):
        b = [v ^ x for v in a]
        i = 0
        while i + 1 < len(b) and b[i] < b[i + 1]:
            i += 1
        while i + 1 < len(b) and b[i] > b[i + 1]:
            i += 1
        if i == len(b) - 1:
            print(x)
            return
    print(-1)


main()
