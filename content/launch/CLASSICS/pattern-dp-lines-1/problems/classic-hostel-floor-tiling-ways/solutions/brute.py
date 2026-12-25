import sys


SHAPES = [[(0, 0), (1, 0)], [(0, 0), (0, 1)],
          [(0, 0), (1, 0), (0, 1)], [(0, 0), (1, 0), (1, 1)],
          [(0, 0), (0, 1), (1, 1)], [(1, 0), (0, 1), (1, 1)]]


def main():
    n = int(sys.stdin.read())
    used = set()

    def fill(spot):
        while spot < 2 * n and (spot % 2, spot // 2) in used:
            spot += 1
        if spot == 2 * n:
            return 1
        row, col = spot % 2, spot // 2
        total = 0
        for shape in SHAPES:
            top, left = min((c, r) for r, c in shape)[::-1]
            cells = [(row + r - top, col + c - left) for r, c in shape]
            if all(0 <= r < 2 and 0 <= c < n and (r, c) not in used for r, c in cells):
                used.update(cells)
                total += fill(spot + 1)
                used.difference_update(cells)
        return total

    print(fill(0) % 998244353)


main()
