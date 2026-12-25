import sys


def min_flips(a, b, c):
    # Return the fewest moves so that a OR b becomes c.
    flips = 0
    while a or b or c:
        x, y, z = a & 1, b & 1, c & 1
        cost = 1 - (x | y) if z else x + y
        flips += cost  # viz: bit
        a, b, c = a >> 1, b >> 1, c >> 1
    return flips


def main():
    data = sys.stdin.read().split()
    out = []
    for k in range(int(data[0])):
        a, b, c = (int(v) for v in data[1 + 3 * k:4 + 3 * k])
        out.append(min_flips(a, b, c))
    print(*out, sep="\n")


main()
