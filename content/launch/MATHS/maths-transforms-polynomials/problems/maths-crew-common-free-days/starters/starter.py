from operator import add, sub

MOD = 998244353


def supersets(a, op):
    size, h = len(a), 1
    while h < size:
        if h * h < size:
            for j in range(h):
                a[j::2 * h] = map(op, a[j::2 * h], a[j + h::2 * h])
        else:
            for i in range(0, size, 2 * h):
                a[i:i + h] = map(op, a[i:i + h], a[i + h:i + 2 * h])
        h *= 2


def crew_counts(m, k, free, senior):
    # Return a list of m + 1 counts modulo 998244353.
    # TODO: your code here
    return [0] * (m + 1)


def main():
    # read the input, solve, print
    pass


main()
