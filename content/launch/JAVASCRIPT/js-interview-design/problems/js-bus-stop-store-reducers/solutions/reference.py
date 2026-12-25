import sys


def main():
    rows = sys.stdin.read().split("\n")
    k, q = map(int, rows[0].split())
    names = rows[1].split()
    board = {name: 0 for name in names}
    version = 0
    seen = 0
    subs = {}
    joined = set()
    out = []
    for row in rows[2:2 + q]:
        w = row.split()
        if w[0] == "get":
            out.append(" ".join(str(board[n]) for n in names) + (" same" if version == seen else " new"))
            seen = version
            continue
        if w[0] == "sub":
            subs[w[1]] = (w[2], w[3] if len(w) > 3 else None)
            continue
        if w[0] == "unsub":
            subs.pop(w[1], None)
            continue
        after = dict(board)
        if w[0] == "all":
            for n in names:
                after[n] += int(w[1])
        elif w[1] in after:
            after[w[1]] = after[w[1]] + int(w[2]) if w[0] == "add" else int(w[2])
        if after == board:
            continue
        board = after
        version += 1
        for x in list(subs):
            if x not in subs:
                continue
            kind, other = subs[x]
            out.append(f"{x} {sum(board.values())}")
            if kind == "once":
                del subs[x]
            elif kind == "drop":
                subs.pop(other, None)
            elif kind == "join" and x not in joined:
                joined.add(x)
                subs[other] = ("plain", None)
    print("\n".join(out))


main()
