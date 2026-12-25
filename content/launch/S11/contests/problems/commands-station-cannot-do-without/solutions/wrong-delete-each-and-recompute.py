import sys


def rank(values):
    basis = {}
    size = 0
    for v in values:
        while v:
            top = v.bit_length()
            if top not in basis:
                basis[top] = v
                size += 1
                break
            v ^= basis[top]
    return size


def main():
    data = list(map(int, sys.stdin.read().split()))
    c = data[1:]
    full = rank(c)
    found = [i + 1 for i in range(len(c)) if rank(c[:i] + c[i + 1:]) < full]
    print(len(found))
    if found:
        print(*found)


main()
