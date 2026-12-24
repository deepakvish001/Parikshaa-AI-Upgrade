import sys
import heapq


class BillPad:
    def __init__(self):
        self.price = []
        self.gone = []
        self.stack = []
        self.heap = []
        self.live = 0

    def add(self, price):
        line = len(self.price)
        self.price.append(price)
        self.gone.append(False)
        self.stack.append(line)
        heapq.heappush(self.heap, (-price, line))
        self.live += 1
        return self.live  # viz: add

    def undo(self):
        if not self.live:
            return 0
        while self.gone[self.stack[-1]]:
            self.stack.pop()
        line = self.stack.pop()
        self.gone[line] = True
        self.live -= 1
        return self.price[line]  # viz: undo

    def strike_costliest(self):
        if not self.live:
            return 0
        while self.gone[self.heap[0][1]]:
            heapq.heappop(self.heap)
        line = heapq.heappop(self.heap)[1]
        self.gone[line] = True
        self.live -= 1
        return self.price[line]  # viz: strike


def main():
    data = iter(sys.stdin.read().split())
    pad = BillPad()
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        if op == "A":
            out.append(pad.add(int(next(data))))
        elif op == "U":
            out.append(pad.undo())
        else:
            out.append(pad.strike_costliest())
    print("\n".join(map(str, out)))


main()
