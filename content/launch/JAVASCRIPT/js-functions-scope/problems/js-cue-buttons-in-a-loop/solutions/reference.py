import sys


def main():
    lines = sys.stdin.read().split("\n")
    boards = []
    for i in range(2):
        boards.append([w for w in lines[i].split()[1:] if w != "-"])
    own = [[0] * len(board) for board in boards]
    total = [0, 0]
    out = []
    for i in range(int(lines[2])):
        x, b = map(int, lines[3 + i].split())
        x -= 1
        if b > len(boards[x]):
            out.append("NO")
            continue
        own[x][b - 1] += 1
        total[x] += 1
        out.append(f"{b} {boards[x][b - 1]} {own[x][b - 1]} {total[x]}")
    print("\n".join(out))


main()
