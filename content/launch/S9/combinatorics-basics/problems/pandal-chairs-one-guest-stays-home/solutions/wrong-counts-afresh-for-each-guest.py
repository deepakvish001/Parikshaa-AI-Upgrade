import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = data[1:]
    answers = []
    for gone in range(len(a)):
        ways = 1
        for taken, limit in enumerate(sorted(a[:gone] + a[gone + 1 :])):
            ways = ways * max(0, limit - taken) % 1000000007
        answers.append(ways)
    print(*answers)


main()
