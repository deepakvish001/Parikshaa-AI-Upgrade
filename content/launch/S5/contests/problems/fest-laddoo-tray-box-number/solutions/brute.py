import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for q in range(data[0]):
        n, k, p = data[1 + 3 * q : 4 + 3 * q]
        sizes = []

        def pack(x):
            if x <= k:
                sizes.append(x)
                return
            pack((x + 1) // 2)
            pack(x // 2)

        pack(n)
        seen = 0
        for number, size in enumerate(sizes, 1):
            seen += size
            if seen >= p:
                print(number, size)
                break


main()
