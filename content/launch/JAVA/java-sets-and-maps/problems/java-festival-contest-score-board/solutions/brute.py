import sys

def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    board = {}
    for t in range(q):
        op = next(it)
        if op == "add":
            n, p = next(it), int(next(it))
            if n not in board:
                board[n] = (p, t)
            elif p:
                board[n] = (board[n][0] + p, t)
        elif op == "remove":
            board.pop(next(it), None)
        elif op == "top":
            if not board:
                print("none")
                continue
            best = max(s for s, _ in board.values())
            group = [(w, n) for n, (s, w) in board.items() if s == best]
            print(best, len(group), min(group)[1])
        else:
            n = next(it)
            higher = []
            if n in board:
                higher = [(s, w, m) for m, (s, w) in board.items() if s > board[n][0]]
            if higher:
                s, w, m = min(higher)
                print(m, s)
            else:
                print("none")

main()
