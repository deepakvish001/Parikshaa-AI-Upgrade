import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, m = data[0], data[1]
    seen = set()
    for i in range(m):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        x = b
        while True:
            seen.add(x)
            x = x * a % p
            if x == b:
                break
    print(len(seen))


main()
