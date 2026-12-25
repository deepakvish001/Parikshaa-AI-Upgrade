import sys


class PriceBoard:
    # TODO: your data goes here

    def set(self, clerk, item, price):
        # TODO: your code here
        return "OK"

    def remove(self, clerk, item):
        # TODO: your code here
        return "OK"

    def undo(self, clerk):
        # TODO: your code here
        return "OK"

    def redo(self, clerk):
        # TODO: your code here
        return "OK"

    def price(self, item):
        # TODO: your code here
        return "NONE"

    def who(self, item):
        # TODO: your code here
        return "NONE"


def main():
    data = iter(sys.stdin.read().split())
    board = PriceBoard()
    replies = []
    for _ in range(int(next(data))):
        word = next(data)
        first = int(next(data))
        if word == "SET":
            item = int(next(data))
            reply = board.set(first, item, int(next(data)))
        elif word == "REMOVE":
            reply = board.remove(first, int(next(data)))
        elif word == "UNDO":
            reply = board.undo(first)
        elif word == "REDO":
            reply = board.redo(first)
        elif word == "PRICE":
            reply = board.price(first)
        else:
            reply = board.who(first)
        replies.append(reply)  # viz: reply
    print("\n".join(replies))


main()
