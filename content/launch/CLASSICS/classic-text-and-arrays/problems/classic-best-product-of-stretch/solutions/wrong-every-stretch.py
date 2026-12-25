import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    best = a[0]
    for i in range(len(a)):
        p = 1
        for j in range(i, len(a)):
            p *= a[j]
            best = max(best, p)
    print(best)


main()
