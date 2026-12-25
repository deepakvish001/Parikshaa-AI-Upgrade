import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    first = (data[1], -data[2])
    best = first
    at = 1
    for i in range(2, n + 1):
        cur = (data[2 * i - 1], -data[2 * i])
        if cur > best:
            word = "better"
            best = cur
            at = i
        elif cur < best:
            word = "worse"
        else:
            word = "same"
        print(word, "yes" if cur == first else "no")
    print("best", at)


main()
