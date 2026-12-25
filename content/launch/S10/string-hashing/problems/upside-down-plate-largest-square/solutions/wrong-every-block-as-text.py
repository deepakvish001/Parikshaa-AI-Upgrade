import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    page = data[2:]
    for k in range(min(r, c), 0, -1):
        turned = set()
        for i in range(r - k + 1):
            for j in range(c - k + 1):
                turned.add(tuple(page[x][j:j + k][::-1] for x in range(i + k - 1, i - 1, -1)))
        for i in range(r - k + 1):
            for j in range(c - k + 1):
                if tuple(page[x][j:j + k] for x in range(i, i + k)) in turned:
                    print(k, i + 1, j + 1)
                    return


main()
