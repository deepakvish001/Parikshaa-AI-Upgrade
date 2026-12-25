import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    groups = [[], [], []]
    for i in range(n):
        code, ready, express = data[1 + 3 * i:4 + 3 * i]
        groups[2 if not ready else 1 - express].append(code)
    print(len(groups[0]), len(groups[0]) + len(groups[1]))
    print(*(groups[0] + groups[1] + groups[2]))


main()
