import sys


board = []
asked = 0


def ask(r, c):
    # the colour of the bead in row r, column c
    global asked
    if asked == 3 * len(board) + 10:
        print("Too many questions")
        sys.exit(0)
    asked += 1
    return board[r - 1][c - 1]


def find_triangle(n):
    # Return (r, c, t). Call ask(r, c) at most 3n + 10 times.
    seen = {}

    def colour(r, c):
        if (r, c) not in seen:
            seen[r, c] = ask(r, c)
        return seen[r, c]

    def doors(r1, c1, r2, c2):
        # is the number of red-green threads on this straight line odd?
        if n > 0:
            return "B" != colour(r1, c1) != colour(r2, c2) != "B"
        if r1 == r2 == n or c1 == c2 == 1 or c1 == c2 == n:
            return False
        odd = False
        while (r1, c1) != (r2, c2):
            now = colour(r1, c1)
            if r1 < r2:
                r1 += 1
            else:
                c1 += 1
            if "B" != now != colour(r1, c1) != "B":
                odd = not odd
        return odd

    def odd_rim(part):
        top, left, bottom, right = part
        rows = doors(top, left, top, right) ^ doors(bottom, left, bottom, right)
        return rows ^ doors(top, left, bottom, left) ^ doors(top, right, bottom, right)

    part = (1, 1, n, n)
    while max(part[2] - part[0], part[3] - part[1]) > 1:
        top, left, bottom, right = part
        if right - left >= bottom - top:
            middle = (left + right) // 2
            one, two = (top, left, bottom, middle), (top, middle, bottom, right)
        else:
            middle = (top + bottom) // 2
            one, two = (top, left, middle, right), (middle, left, bottom, right)
        part = one if odd_rim(one) else two  # viz: cut
    r, c = part[0], part[1]
    if len({colour(r, c), colour(r, c + 1), colour(r + 1, c + 1)}) == 3:
        return r, c, 1
    return r, c, 2


def main():
    data = sys.stdin.read().split()
    board.extend(data[1:])
    print(*find_triangle(int(data[0])))


main()
