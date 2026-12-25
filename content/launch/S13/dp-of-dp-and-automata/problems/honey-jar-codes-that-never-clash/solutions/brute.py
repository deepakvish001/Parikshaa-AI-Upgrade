import sys


def main():
    p, q = map(int, sys.stdin.read().split())
    if p % 10 == 1:
        print(-1)
        return
    x = 0
    while q:
        x += 1
        code, seal = str(x), str(p * x)
        if all(a != b for a, b in zip(reversed(code), reversed(seal))):
            q -= 1
    print(x)


main()
