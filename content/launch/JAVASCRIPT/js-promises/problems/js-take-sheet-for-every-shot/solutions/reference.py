import sys


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    n, q = int(rows[0][0]), int(rows[0][1])
    said = [None] * n
    for i in range(n):
        row = rows[1 + i]
        if row[0] in ("v", "f", "d"):
            said[i] = "ok:%d" % int(row[1])
        elif row[0] in ("r", "b"):
            said[i] = "no:%d" % int(row[1])
    left = said.count(None)
    done = 0 if left == 0 else None
    for j in range(q):
        row = rows[1 + n + j]
        i = int(row[0]) - 1
        if said[i] is None:
            said[i] = "%s:%d" % ("no" if row[1] == "no" else "ok", int(row[2]))
            left -= 1
            if left == 0:
                done = j + 1
    if done is None:
        print("pending")
    else:
        print("ready %d" % done)
        print(" ".join(said) or "-")


main()
