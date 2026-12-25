import sys


def one_swap_down(a):
    # Return the new line; a has at least one number.
    n = len(a)
    i = 0
    while i < n - 1 and a[i] <= a[i + 1]:
        i += 1
    if i >= n - 1:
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
