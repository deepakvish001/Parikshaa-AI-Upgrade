import sys


def longest_board(a, b, c):
    # Return a longest string with at most a 'a', b 'b', c 'c' and no three equal letters in a row.
    left = [a, b, c]
    order = sorted(range(3), key=lambda i: -left[i])
    text = ""
    while True:
        before = len(text)
        big = order[0]
        ch = "abc"[big]
        while left[big] and not text.endswith(ch * 2):
            text += ch
            left[big] -= 1
        for i in order[1:]:
            if left[i] and not text.endswith("abc"[i] * 2):
                text += "abc"[i]
                left[i] -= 1
                break
        if len(text) == before:
            return text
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
