import sys


def main():
    data = sys.stdin.read().split()
    names = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    for i in range(int(data[0])):
        a, b, code = int(data[3 * i + 1]), int(data[3 * i + 2]), data[3 * i + 3]
        value = sum(names.index(c) * a ** (len(code) - 1 - j) for j, c in enumerate(code))
        powers = [1]
        while powers[-1] * b <= value:
            powers.append(powers[-1] * b)
        out = ""
        for p in reversed(powers):
            d = 0
            while value >= p:
                value -= p
                d += 1
            out += names[d]
        print(out)


main()
