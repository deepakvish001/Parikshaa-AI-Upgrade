import sys


def main():
    data = sys.stdin.read().split()
    n, m, s = int(data[0]), int(data[1]), data[2]
    total = 0
    for i in range(n):
        sign, shift = 1, 0
        for j in range(i, n):
            if s[j] == "R":
                shift = (shift + sign) % m
            sign = -sign
            if sign == 1 and shift == 0:
                total += 1
    print(total)


main()
