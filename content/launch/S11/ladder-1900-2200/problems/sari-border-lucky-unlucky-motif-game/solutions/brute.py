import sys


def main():
    data = sys.stdin.read().split()
    k, m = int(data[0]), int(data[1])
    lucky, unlucky = [], []
    for i in range(m):
        (lucky if data[2 + 2 * i] == "L" else unlucky).append(data[3 + 2 * i])
    starts = {""}
    for word in lucky + unlucky:
        for i in range(1, len(word)):
            starts.add(word[:i])
    moves = {}
    for p in starts:
        row = []
        for c in "abcdefgh"[:k]:
            t = p + c
            if any(t.endswith(w) for w in unlucky):
                row.append("U")
            elif any(t.endswith(w) for w in lucky):
                row.append("L")
            else:
                while t not in starts:
                    t = t[1:]
                row.append("=" + t)
        moves[p] = row
    win, lose = set(), set()
    for turn in range(1, 2 * len(starts) + 3):
        new_win = {p for p in starts if any(x == "L" or (x[0] == "=" and x[1:] in lose) for x in moves[p])}
        new_lose = {p for p in starts if all(x == "U" or (x[0] == "=" and x[1:] in win) for x in moves[p])}
        win, lose = new_win, new_lose
        if "" in win:
            print("FIRST", turn)
            return
        if "" in lose:
            print("SECOND", turn)
            return
    print("DRAW")


main()
