import sys


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        n, a, b = (int(z) for z in data[1 + 3 * k:4 + 3 * k])

        def fails(loaded):
            return a in loaded and b in loaded

        for i in range(1, n + 1):
            for j in range(i + 1, n + 1):
                if fails((i, j)):
                    print(i, j)


main()
