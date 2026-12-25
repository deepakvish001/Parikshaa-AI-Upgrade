import sys


def main():
    n = int(sys.stdin.read())
    weight = [sum(map(int, str(v))) for v in range(n + 1)]
    good = 0
    for y in range(n + 1):
        for x in range(y):
            if weight[x] > weight[y]:
                good += 1
    print(good % 1000000007)


main()
