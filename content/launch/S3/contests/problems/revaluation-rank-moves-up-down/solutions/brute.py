import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    first = [int(x) for x in data[1:n + 1]]
    second = [int(x) for x in data[n + 1:2 * n + 1]]
    up = down = 0
    for i in range(n):
        old = 1
        new = 1
        for j in range(n):
            if first[j] > first[i]:
                old += 1
            if second[j] > second[i]:
                new += 1
        up += new < old
        down += new > old
    print(up, down)


main()
