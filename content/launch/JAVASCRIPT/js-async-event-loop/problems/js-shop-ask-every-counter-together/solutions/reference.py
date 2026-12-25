import sys


def main():
    rows = sys.stdin.read().split("\n")
    n = int(rows[0])
    items = [rows[i + 1].split() for i in range(n)]
    for it in items:
        print("ask", it[0])
    for i in sorted(range(n), key=lambda i: int(items[i][3])):
        print("got", items[i][0])
    totals = [int(q) * int(p) for _, q, p, _ in items]
    print(" ".join(["bill:"] + [str(t) for t in totals]))
    print("total:", sum(totals))


main()
