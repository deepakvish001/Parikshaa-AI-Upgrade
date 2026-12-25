import sys


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        old, new, i, j = (int(v) for v in data[1 + 4 * k:5 + 4 * k])
        bits = [(old // 2 ** d) % 2 for d in range(31)]
        for d in range(i, j + 1):
            bits[d] = (new // 2 ** (d - i)) % 2
        print(sum(bit * 2 ** d for d, bit in enumerate(bits)))


main()
