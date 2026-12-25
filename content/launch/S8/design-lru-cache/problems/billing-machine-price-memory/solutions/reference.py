import sys
from collections import OrderedDict


class PriceMemory:
    def __init__(self, space):
        self.space = space
        self.total = 0
        self.items = OrderedDict()

    def save(self, item, price, size):
        items = self.items
        if item in items:
            self.total -= items.pop(item)[1]
        items[item] = (price, size)
        self.total += size  # viz: save
        removed = 0
        while self.total > self.space:
            _, (_, old_size) = items.popitem(last=False)
            self.total -= old_size
            removed += 1  # viz: drop
        return removed

    def look_up(self, item):
        items = self.items
        if item not in items:
            return -1
        items.move_to_end(item)  # viz: look
        return items[item][0]


def main():
    data = iter(sys.stdin.read().split())
    memory = PriceMemory(int(next(data)))
    out = []
    for _ in range(int(next(data))):
        op, item = next(data), int(next(data))
        if op == "L":
            out.append(memory.look_up(item))
        else:
            price = int(next(data))
            out.append(memory.save(item, price, int(next(data))))
    print("\n".join(map(str, out)))


main()
