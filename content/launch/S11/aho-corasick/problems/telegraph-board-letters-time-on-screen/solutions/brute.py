import sys


def main():
    data = sys.stdin.read().split()
    keys, words = data[2], data[3:]
    board = ""
    total = [0] * len(words)
    for key in keys:
        if key == "<":
            board = board[:-1]
        else:
            board += key
        for i, word in enumerate(words):
            at = board.find(word)
            while at >= 0:
                total[i] += 1
                at = board.find(word, at + 1)
    print(*total)


main()
