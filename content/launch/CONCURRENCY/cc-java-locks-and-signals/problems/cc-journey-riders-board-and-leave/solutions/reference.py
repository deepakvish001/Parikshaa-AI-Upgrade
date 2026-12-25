import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    s, r = data[0], data[1]
    riders = [data[2 + 3 * i:5 + 3 * i] for i in range(r)]
    for x in range(1, s + 1):
        work = sum(v for b, d, v in riders if b <= x <= d)
        aboard = sum(1 for b, d, v in riders if b <= x < d)
        print(f"station {x}: work {work}, aboard {aboard}")


main()
