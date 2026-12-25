import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:]
    total = 0
    for l in range(n):
        for r in range(l, n):
            block = sorted(a[l:r + 1])
            middle = block[len(block) // 2]
            total += sum(abs(x - middle) for x in block)
    print(total % 1000000007)


main()
