import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    total = 0
    for l in range(len(a)):
        basis = []
        for x in a[l:]:
            for b in basis:
                x = min(x, x ^ b)
            if x:
                basis.append(x)
            total += 2 ** len(basis)
    print(total % 1000000007)


main()
