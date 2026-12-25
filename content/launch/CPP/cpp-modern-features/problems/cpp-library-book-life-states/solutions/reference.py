import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    moves = {
        ("Shelf", "Lend"): "Lent",
        ("Shelf", "Reserve"): "Waiting",
        ("Lent", "Return"): "Shelf",
        ("Lent", "Reserve"): "Reserved",
        ("Reserved", "Return"): "Waiting",
        ("Waiting", "Lend"): "Lent",
        ("Lost", "Find"): "Shelf",
    }
    for s in ("Shelf", "Lent", "Reserved", "Waiting"):
        moves[(s, "Report")] = "Lost"
    book = ["Shelf"] * n
    for i in range(q):
        b = int(data[2 + 2 * i]) - 1
        key = (book[b], data[3 + 2 * i])
        if key in moves:
            book[b] = moves[key]
            print(book[b])
        else:
            print("refused")
    print(*[book.count(s) for s in ("Shelf", "Lent", "Reserved", "Waiting", "Lost")])


main()
