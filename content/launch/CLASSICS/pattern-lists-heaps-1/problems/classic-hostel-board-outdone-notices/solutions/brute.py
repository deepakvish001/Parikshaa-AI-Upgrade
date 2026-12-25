import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    out = []
    for i in range(n):
        stays = True
        for j in range(i + 1, n):
            if a[j] > a[i]:
                stays = False
                break
        if stays:
            out.append(a[i])
    print(*out)


main()
