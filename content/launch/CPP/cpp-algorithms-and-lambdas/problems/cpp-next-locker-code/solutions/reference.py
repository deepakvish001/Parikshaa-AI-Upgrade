import itertools
import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        code, k = data[1 + 2 * i], int(data[2 + 2 * i])
        codes = sorted(set("".join(p) for p in itertools.permutations(code)))
        total = codes.index(code) + k
        print(codes[total % len(codes)], total // len(codes))


main()
