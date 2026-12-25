import sys


def main():
    n = int(sys.stdin.read())

    def fits(m, slabs, biggest):
        if slabs == 1:
            side = int(m**0.5)
            return side * side == m and side <= biggest
        side = min(int(m**0.5), biggest)
        while side * side * slabs >= m and side > 0:
            if m - side * side > 0 and fits(m - side * side, slabs - 1, side):
                return True
            side -= 1
        return False

    slabs = 1
    while not fits(n, slabs, n):
        slabs += 1
    print(slabs)


main()
