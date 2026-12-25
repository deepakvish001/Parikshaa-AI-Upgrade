import sys


def main():
    data = sys.stdin.read().split()
    for b in range(int(data[0])):
        board = data[1 + 9 * b:10 + 9 * b]
        groups = [list(row) for row in board]
        groups += [[board[r][c] for r in range(9)] for c in range(9)]
        for top in (0, 3, 6):
            for left in (0, 3, 6):
                groups.append([board[r][c] for r in range(top, top + 3) for c in range(left, left + 3)])
        ok = True
        for g in groups:
            digits = [x for x in g if x != "."]
            if len(digits) != len(set(digits)):
                ok = False
        print("YES" if ok else "NO")


main()
