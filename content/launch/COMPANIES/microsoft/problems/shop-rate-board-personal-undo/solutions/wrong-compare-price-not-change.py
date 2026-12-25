import sys


class PriceBoard:
    def __init__(self):
        self.top = {}      # item -> newest active change
        self.done = {}     # clerk -> stack of active changes
        self.undone = {}   # clerk -> stack of undone changes

    def set(self, clerk, item, price):
        change = (clerk, item, price, self.top.get(item))
        self.top[item] = change
        self.done.setdefault(clerk, []).append(change)
        self.undone[clerk] = []
        return "OK"

    def remove(self, clerk, item):
        if self.price(item) == "NONE":
            return "NO_ITEM"
        return self.set(clerk, item, None)

    def undo(self, clerk):
        stack = self.done.get(clerk)
        if not stack:
            return "NOTHING_TO_UNDO"
        change = stack[-1]
        now = self.top.get(change[1])
        if now is None or now[2] != change[2]:
            return "BLOCKED"
        self.top[change[1]] = change[3]
        self.undone.setdefault(clerk, []).append(stack.pop())
        return "OK"

    def redo(self, clerk):
        stack = self.undone.get(clerk)
        if not stack:
            return "NOTHING_TO_REDO"
        change = stack[-1]
        if self.top.get(change[1]) is not change[3]:
            return "BLOCKED"
        self.top[change[1]] = change
        self.done[clerk].append(stack.pop())
        return "OK"

    def price(self, item):
        change = self.top.get(item)
        if change is None or change[2] is None:
            return "NONE"
        return str(change[2])

    def who(self, item):
        change = self.top.get(item)
        return "NONE" if change is None else str(change[0])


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
