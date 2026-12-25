import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, p, e = map(int, data[1 + 4 * i:5 + 4 * i])
        total = 0
        for x in range(a + 1):
            value = 1
            for y in range(b + 1):
                if y:
                    value = value * (x + y) // y
                rest, depth = value, 0
                while rest % p == 0:
                    rest //= p
                    depth += 1
                total += depth == e
        print(total % 1000000007)


main()
