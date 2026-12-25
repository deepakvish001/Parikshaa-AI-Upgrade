import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    at = 2
    board = [dict() for _ in range(n + 1)]
    notes = []
    out = []
    for _ in range(q):
        kind = data[at]
        if kind == "+":
            u, v, d = int(data[at + 1]), int(data[at + 2]), int(data[at + 3])
            at += 4
            notes.append((u, v))
            number = len(notes)
            board[u][number, 0] = (v, d)
            board[v][number, 1] = (u, -d)
        elif kind == "-":
            number = int(data[at + 1])
            at += 2
            u, v = notes[number - 1]
            del board[u][number, 0]
            del board[v][number, 1]
        else:
            u, v = int(data[at + 1]), int(data[at + 2])
            at += 3
            year = {u: 0}
            stack = [u]
            broken = False
            while stack:
                x = stack.pop()
                for y, d in board[x].values():
                    if y not in year:
                        year[y] = year[x] + d
                        stack.append(y)
                    elif year[y] != year[x] + d:
                        broken = True
            if v not in year:
                out.append("unknown")
            elif broken:
                out.append("clash")
            else:
                out.append(str(year[v]))
    print("\n".join(out))


main()
