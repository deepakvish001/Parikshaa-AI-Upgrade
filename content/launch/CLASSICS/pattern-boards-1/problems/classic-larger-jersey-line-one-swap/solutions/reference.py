import sys


def one_swap_down(a):
    # Return the new line; a has at least one number.
    n = len(a)
    i = n - 2
    while i >= 0 and a[i] <= a[i + 1]:
        i -= 1  # viz: back
    if i < 0:
        return a
    best = i + 1
    for j in range(i + 1, n):
        if a[j] < a[i] and a[j] > a[best]:  # viz: look
            best = j
    a[i], a[best] = a[best], a[i]
    return a


def main():
    data = sys.stdin.read().split()
    print(*one_swap_down([int(x) for x in data[1:]]))


main()
