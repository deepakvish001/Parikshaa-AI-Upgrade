import sys


def main():
    lines = sys.stdin.read().split("\n")
    board = {}

    def key(pnr):
        age, stamp = board[pnr]
        senior = age >= 60
        return (0 if senior else 1, -age if senior else 0, stamp, pnr)

    for line in lines[1:int(lines[0]) + 1]:
        part = line.split()
        if part[0] == "B":
            pnr = int(part[1])
            if pnr in board:
                print("no")
            else:
                board[pnr] = (int(part[2]), int(part[3]))
                print("yes")
        elif part[0] == "C":
            print("yes" if board.pop(int(part[1]), None) else "no")
        elif part[0] == "F":
            print(min(board, key=key) if board else -1)
        else:
            pnr = int(part[1])
            if pnr not in board:
                print(-1)
            else:
                mine = key(pnr)
                print(1 + sum(1 for other in board if key(other) < mine))


main()
