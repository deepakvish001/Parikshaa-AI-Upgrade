import sys


def main():
    data = sys.stdin.read().split()
    for word in data[1:]:
        n = int(word)
        shapes = unbroken = 0
        a = 1
        while a * a <= n:
            if n % a == 0:
                shapes += 1
                x, y = a, n // a
                while y:
                    x, y = y, x % y
                if x == 1:
                    unbroken += 1
            a += 1
        print(shapes, unbroken)


main()
