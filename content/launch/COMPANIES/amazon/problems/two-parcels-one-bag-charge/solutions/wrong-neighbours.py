import sys


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    w = sorted((int(x) for x in data[2:2 + n]), reverse=True)
    i, charge = 0, 0
    while i < n:
        charge += w[i]
        if i + 1 < n and w[i] + w[i + 1] <= limit:
            i += 2
        else:
            i += 1
    print(charge)


main()
