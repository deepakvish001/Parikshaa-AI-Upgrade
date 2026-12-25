import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    p, q = data[1], data[2]
    pairs = [(data[i], data[i + 1]) for i in range(3, 3 + 2 * (p + q), 2)]
    a, b = pairs[:p], pairs[p:]
    i = j = total = 0
    while i < p and j < q:
        if a[i][0] == b[j][0]:
            total += a[i][1] * b[j][1]
            i += 1
            j += 1
        elif a[i][0] < b[j][0]:
            i += 1
        else:
            j += 1
    print(total)


main()
