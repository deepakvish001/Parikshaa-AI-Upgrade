import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    tags = [int(x) for x in data[1:1 + n]]
    total = 0
    for mask in range(1 << n):
        opened = 0
        for i in range(n):
            if mask >> i & 1:
                opened += 1
            elif tags[i] != opened:
                break
        else:
            total += 1
    print(total % 1000000007)


main()
