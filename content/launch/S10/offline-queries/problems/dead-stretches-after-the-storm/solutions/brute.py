import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    at = 2 + n
    for i in range(q):
        l, r, w = data[at + 3 * i:at + 3 * i + 3]
        stretches, dead = 0, False
        for x in a[l - 1:r]:
            if x < w and not dead:
                stretches += 1
            dead = x < w
        print(stretches)


main()
