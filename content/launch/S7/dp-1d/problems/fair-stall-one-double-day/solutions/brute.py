import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    p = data[1:]
    best = -10**18
    for left in range(len(p)):
        for right in range(left, len(p)):
            total = sum(p[left:right + 1])
            best = max(best, total, total + max(p[left:right + 1]))
    print(best)


main()
