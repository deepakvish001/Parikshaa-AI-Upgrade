import sys


def drops_to_add(n, a):
    sips = 0
    last = 0
    for i in range(n - 1):
        need = a[i] - last
        last = 0
        while last < need:
            last += 1
            sips += 1
    if a[n - 1] > last:
        sips += a[n - 1] - last  # viz: end
    return 2 * sips - sum(a)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:]]
    print(drops_to_add(n, a))


main()
