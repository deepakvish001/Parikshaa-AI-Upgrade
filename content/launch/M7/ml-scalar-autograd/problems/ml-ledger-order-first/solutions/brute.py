import sys


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        n, root = int(rows[at][0]), int(rows[at][1])
        ways = [[int(x) for x in r[1:]] for r in rows[at + 1:at + 1 + n]]
        at += n + 1
        order = []

        def visit(k):
            if k in order:
                return
            for p in ways[k]:
                visit(p)
            order.append(k)

        visit(root)
        print(len(order))
        print(" ".join(map(str, order)))


main()
