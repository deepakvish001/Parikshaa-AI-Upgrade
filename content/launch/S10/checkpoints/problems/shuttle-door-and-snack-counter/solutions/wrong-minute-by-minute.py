import sys


def main():
    a, u, b, v, k = map(int, sys.stdin.read().split())
    t = 0
    while True:
        if t % a < u and t % b < v:
            k -= 1
            if k == 0:
                break
        t += 1
    print(t)


main()
