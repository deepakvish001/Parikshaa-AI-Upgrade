import sys


def main():
    data = sys.stdin.read().split()
    n, x, y, z = (int(v) for v in data[:4])
    s = data[4]
    total = 0
    for start in range(n):
        o = a = b = 0
        for letter in s[start:]:
            if letter == "O":
                o += 1
            elif letter == "A":
                a += 1
            else:
                b += 1
            if o * y == a * x and a * z == b * y and o * z == b * x:
                total += 1
    print(total)


main()
