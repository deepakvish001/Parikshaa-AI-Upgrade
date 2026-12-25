import sys


def longest_board(a, b, c):
    # Return a longest string with at most a 'a', b 'b', c 'c' and no three equal letters in a row.
    left = [a, b, c]
    board = []
    while True:
        pick = -1
        for i in range(3):
            blocked = len(board) >= 2 and board[-1] == board[-2] == "abc"[i]
            if left[i] > 0 and not blocked and (pick < 0 or left[i] > left[pick]):
                pick = i
        if pick < 0:
            break
        board.append("abc"[pick])  # viz: add
        left[pick] -= 1
    return "".join(board)


def main():
    a, b, c = map(int, sys.stdin.read().split())
    print(longest_board(a, b, c))


main()
