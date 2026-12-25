import sys


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    n, q = int(rows[0][0]), int(rows[0][1])
    winner = None
    pending = set()
    for i in range(n):
        row = rows[1 + i]
        if row[0] == "p":
            pending.add(i)
        elif winner is None:
            winner = ("no" if row[0] == "r" else "ok", 0, int(row[1]), i)
    for j in range(q):
        row = rows[1 + n + j]
        i = int(row[0]) - 1
        if winner is None and i in pending:
            winner = (row[1], j + 1, int(row[2]), i)
    if winner is None:
        print("pending")
        print("stopped -")
        return
    print(winner[0], winner[1], winner[2])
    others = [str(k + 1) for k in range(n) if k != winner[3]]
    print("stopped", " ".join(others) or "-")


main()
