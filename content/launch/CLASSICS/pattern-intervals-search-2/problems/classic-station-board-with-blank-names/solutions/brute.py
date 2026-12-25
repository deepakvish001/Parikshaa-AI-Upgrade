import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    board = data[2:2 + n]
    answers = []
    for name in data[2 + n:2 + n + q]:
        where = -1
        for line, word in enumerate(board):
            if word == name:
                where = line
                break
        answers.append(where)
    print(*answers)


main()
