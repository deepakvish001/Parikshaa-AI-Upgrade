import sys


def dark_ways(floor):
    # floor is a list of strings, one per row. Return the number of paths that end with the light off.
    mod = 1000000007
    cols = len(floor[0])
    off = [0] * cols
    on = [0] * cols
    for i, row in enumerate(floor):
        for j, cell in enumerate(row):
            if i == 0 and j == 0:
                a, b = 1, 0
            else:
                a, b = off[j], on[j]
                if j:
                    a = (a + off[j - 1]) % mod
                    b = (b + on[j - 1]) % mod
            if cell == "#":
                a = b = 0
            elif cell == "S":
                a, b = b, a
            off[j], on[j] = a, b  # viz: cell
    return off[cols - 1]


def main():
    data = sys.stdin.read().split()
    print(dark_ways(data[2:]))


main()
