import sys


def is_clean(board):
    # board is a list of 9 strings of length 9. Return True if no group repeats a digit.
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    for r in range(9):
        for c in range(9):
            digit = board[r][c]
            if digit == ".":
                continue
            box = r // 3 * 3 + c // 3
            if digit in rows[r] or digit in cols[c] or digit in boxes[box]:  # viz: look
                return False
            rows[r].add(digit)
            cols[c].add(digit)
            boxes[box].add(digit)
    return True


def main():
    data = sys.stdin.read().split()
    for b in range(int(data[0])):
        print("YES" if is_clean(data[1 + 9 * b:10 + 9 * b]) else "NO")


main()
