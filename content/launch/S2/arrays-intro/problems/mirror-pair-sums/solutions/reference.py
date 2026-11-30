import sys


def mirror_pair_sums(a):
    # (n + 1) // 2 sums: box i plus its mirror box n - 1 - i. For odd n the last
    # step reaches the middle box, whose mirror is itself.
    n = len(a)
    m = (n + 1) // 2
    r = [0] * m
    for i in range(m):
        r[i] = a[i] + a[n - 1 - i]  # viz: pair
    return r


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    r = mirror_pair_sums(a)
    sys.stdout.write(" ".join(map(str, r)) + "\n")


main()
