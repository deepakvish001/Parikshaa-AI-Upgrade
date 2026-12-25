import sys
from bisect import bisect_left, insort


def main():
    data = sys.stdin.read().split("\n")
    board = []
    cur = {}
    out = []

    def drop(name):
        key = cur.pop(name)
        del board[bisect_left(board, key)]

    def top():
        return board[0][2] if board else "-"

    for line in data[1:1 + int(data[0])]:
        p = line.split()
        if p[0] == "1":
            if p[1] in cur:
                drop(p[1])
            key = (-int(p[2]), int(p[3]), p[1])
            cur[p[1]] = key
            insort(board, key)
            out.append("%d %s" % (len(board), top()))
        elif p[0] == "2":
            had = p[1] in cur
            if had:
                drop(p[1])
            out.append("%s %d %s" % ("true" if had else "false", len(board), top()))
        elif p[0] == "3":
            if p[1] in cur:
                i = bisect_left(board, cur[p[1]]) + 1
                out.append(board[i][2] if i < len(board) else "-")
            else:
                out.append("-")
        else:
            a = (-int(p[2]), int(p[3]), p[1])
            b = (-int(p[5]), int(p[6]), p[4])
            out.append("%s %d" % ("true" if a == b else "false", (a > b) - (a < b)))
    print("\n".join(out))


main()
