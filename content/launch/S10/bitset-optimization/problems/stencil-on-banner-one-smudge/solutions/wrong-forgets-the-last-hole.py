import sys


def stencil_places(s, holes):
    back = s[::-1]
    present = set(s)
    where = {}
    for letter in present:
        table = {ord(c): "1" if c == letter else "0" for c in present}
        where[letter] = int(back.translate(table), 2)
    exact = near = (1 << (len(s) - len(holes) + 1)) - 1
    for j, letters in enumerate(holes[:-1] if len(holes) > 1 else holes):
        fits = 0
        for c in letters:
            fits |= where.get(c, 0)
        fits >>= j
        near = (near & fits) | exact  # viz: hole
        exact &= fits
    first = (near & -near).bit_length()
    return bin(near).count("1"), first


def main():
    data = sys.stdin.read().split()
    print(*stencil_places(data[0], data[2:2 + int(data[1])]))


main()
