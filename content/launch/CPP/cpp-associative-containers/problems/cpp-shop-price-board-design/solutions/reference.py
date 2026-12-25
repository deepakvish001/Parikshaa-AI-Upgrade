import sys
from bisect import bisect_left, bisect_right, insort


def main():
    lines = sys.stdin.read().split("\n")
    board = {}
    out = []
    for i in range(1, int(lines[0]) + 1):
        w = lines[i].split()
        if w[0] == "5":
            out.append(str(len(board)))
            continue
        item = w[1]
        offers = board.get(item, [])
        if w[0] == "1":
            insort(board.setdefault(item, []), int(w[2]))
        elif w[0] == "2":
            price = int(w[2])
            at = bisect_left(offers, price)
            if at < len(offers) and offers[at] == price:
                offers.pop(at)
                if not offers:
                    del board[item]
                out.append("yes")
            else:
                out.append("no")
        elif w[0] == "3":
            out.append(f"{offers[0]} {offers[-1]}" if offers else "-1 -1")
        else:
            at = bisect_right(offers, int(w[2]))
            out.append(str(offers[at - 1]) if at else "-1")
    print("\n".join(out))


main()
