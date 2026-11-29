import sys


def print_pairs(a):
    # Box i pairs with box n - 1 - i. There are n // 2 pairs; if n is odd, box n // 2 is left alone.
    n = len(a)
    m = n // 2
    for i in range(m):
        j = n - 1 - i
        sys.stdout.write(str(a[i]) + " " + str(a[j]) + "\n")  # viz: pair
    if n % 2 == 1:
        sys.stdout.write(str(a[m]) + "\n")  # viz: middle


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    print_pairs(a)


main()
