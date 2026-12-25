import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    till = 0
    out = []
    for i in range(n):
        sign, r, p = data[1 + 3 * i: 4 + 3 * i]
        value = int(r) * 100 + int(p)
        till += value if sign == "+" else -value
        a = abs(till)
        out.append("%s%d.%02d" % ("-" if till < 0 else "", a // 100, a % 100))
    print("\n".join(out))


main()
