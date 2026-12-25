import sys


def fair_start(n, k, s):
    run = 0
    for i in range(n):
        run = run if s[i] == "R" else run + 1  # viz: day
        if run == k:
            return i - k + 2
    return -1


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, s = int(data[at]), int(data[at + 1]), data[at + 2]
        at += 3
        print(fair_start(n, k, s))


main()
