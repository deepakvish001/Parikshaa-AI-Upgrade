import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        l, r, s = map(int, data[1 + 3 * i:4 + 3 * i])
        code = 0
        for stall in range(l, r + 1, 2 ** s):
            code ^= stall
        out.append(code)
    print("\n".join(map(str, out)))


main()
