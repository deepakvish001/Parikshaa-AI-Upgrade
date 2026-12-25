import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    load = [int(x) for x in data[1:1 + n]]
    total = sum(load)
    if total % n:
        print(-1)
        return
    print(sum(x - total // n for x in load if x > total // n))


main()
