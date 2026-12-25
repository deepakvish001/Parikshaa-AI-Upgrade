import sys


class OutOfStock(Exception):
    pass
def sell(stock, item, qty):
    # TODO: your code here
    return 0


def main():
    words = sys.stdin.read().split()
    n, q = int(words[0]), int(words[1])
    stock = {words[2 + 2 * i]: int(words[3 + 2 * i]) for i in range(n)}
    errors = []
    for j in range(q):
        item = words[2 + 2 * n + 2 * j]
        qty = int(words[3 + 2 * n + 2 * j])
        try:
            print("ok", sell(stock, item, qty))
        except OutOfStock as error:
            errors.append(error)
            print(error)
    for error in errors:
        print(error.item, error.wanted - error.left)
    print("errors", len(errors))


main()
