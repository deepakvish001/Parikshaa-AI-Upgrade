import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, M, S = data[0], data[1], data[2]
    states = {(0, 0, 0)}
    for i in range(n):
        c, a, g = data[3 + 3 * i: 6 + 3 * i]
        states |= {(x + c, y + a, z + g) for x, y, z in states if x + c <= M and y + a <= S}
    print(max(z for x, y, z in states))


main()
