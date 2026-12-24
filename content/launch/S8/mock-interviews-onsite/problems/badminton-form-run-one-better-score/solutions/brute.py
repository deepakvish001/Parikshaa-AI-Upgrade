import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = data[1:]
    out = []
    for i in range(len(a)):
        better, j = 0, i
        while j >= 0:
            if a[j] > a[i]:
                better += 1
                if better == 2:
                    break
            j -= 1
        out.append(i - j)
    print(*out)


main()
