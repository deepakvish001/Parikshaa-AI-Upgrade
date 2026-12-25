import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    b = [int(x) for x in data[1:n + 1]]
    for h in range(n, -1, -1):
        good = 0
        for x in b:
            if x >= h:
                good += 1
        if good >= h:
            print(h)
            return


main()
