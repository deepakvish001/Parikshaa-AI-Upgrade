import sys


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        a, b, c = (int(v) for v in data[1 + 3 * k:4 + 3 * k])
        total = 0
        for i in range(31):
            x, y, z = (a >> i) & 1, (b >> i) & 1, (c >> i) & 1
            total += min((p != x) + (q != y) for p in (0, 1) for q in (0, 1) if (p | q) == z)
        print(total)


main()
