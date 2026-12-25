import sys


def bracket_orders(n, d):
    # Return all balanced strings of n pairs with depth at most d, in dictionary order.
    records = []
    path = []

    def go(opened, closed):
        if closed == n:
            records.append("".join(path))  # viz: save
            return
        if opened < n and opened - closed < d:
            path.append("(")  # viz: open
            go(opened + 1, closed)
            path.pop()
        if closed < opened:
            path.append(")")
            go(opened, closed + 1)
            path.pop()

    go(0, 0)
    return records


def main():
    n, d = map(int, sys.stdin.read().split())
    print("\n".join(bracket_orders(n, d)))


main()
