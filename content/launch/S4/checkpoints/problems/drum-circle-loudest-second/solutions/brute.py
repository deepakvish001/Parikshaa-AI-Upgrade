import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    p = data[2:]
    best, loud = 1, -1
    for s in range(1, T + 1):
        now = 0
        for q in p:
            if s % q == 0:
                now += 1
        if now > loud:
            best, loud = s, now
    print(best, loud)


main()
