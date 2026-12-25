import sys
import pandas as pd


def sales_board(bills, menu):
    board = bills.pivot_table(index="counter", columns="sweet", values="boxes", aggfunc="count", fill_value=0)
    return board.reindex(columns=menu, fill_value=0)


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        n = int(next(d))
        m = int(next(d))
        menu = [next(d) for _ in range(m)]
        counters, sweets, boxes = [], [], []
        for _ in range(n):
            counters.append(next(d))
            sweets.append(next(d))
            boxes.append(int(next(d)))
        out = sales_board(pd.DataFrame({"counter": counters, "sweet": sweets, "boxes": boxes}), menu)
        print(len(out))
        for name, row in zip(out.index, out.to_numpy().tolist()):
            print(name, *[int(v) for v in row])


main()
