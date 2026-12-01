import heapq
import sys


class TopBoard:
    # top: min-heap of the k best scores on the board; rest: max-heap (negated) of the others.
    # Removed scores stay inside a heap until they reach its top: gone_top / gone_rest count them.
    def __init__(self, k):
        self.k = k
        self.top, self.rest = [], []
        self.gone_top, self.gone_rest = {}, {}
        self.top_n = self.rest_n = 0
        self.top_sum = 0

    def _clean(self):
        top, rest = self.top, self.rest
        while top and self.gone_top.get(top[0], 0) > 0:
            self.gone_top[top[0]] -= 1
            heapq.heappop(top)
        while rest and self.gone_rest.get(-rest[0], 0) > 0:
            self.gone_rest[-rest[0]] -= 1
            heapq.heappop(rest)

    def add(self, x):
        self._clean()
        if self.top_n < self.k:
            heapq.heappush(self.top, x)
            self.top_n += 1
            self.top_sum += x
        elif x > self.top[0]:
            # x joins the best k; the smallest of them moves down to rest.
            low = heapq.heappop(self.top)
            heapq.heappush(self.rest, -low)
            self.rest_n += 1
            heapq.heappush(self.top, x)
            self.top_sum += x - low
        else:
            heapq.heappush(self.rest, -x)
            self.rest_n += 1
        best = self.top_sum  # viz: add

    def remove(self, x):
        self._clean()
        if self.top_n > 0 and x >= self.top[0]:
            # x is one of the best k: mark it gone, then the best of rest moves up.
            self.gone_top[x] = self.gone_top.get(x, 0) + 1
            self.top_n -= 1
            self.top_sum -= x
            self._clean()
            if self.rest_n > 0:
                up = -heapq.heappop(self.rest)
                self.rest_n -= 1
                heapq.heappush(self.top, up)
                self.top_n += 1
                self.top_sum += up
        else:
            self.gone_rest[x] = self.gone_rest.get(x, 0) + 1
            self.rest_n -= 1
        best = self.top_sum  # viz: remove

    def best_sum(self):
        return self.top_sum


def main():
    data = sys.stdin.buffer.read().split()
    q, k = int(data[0]), int(data[1])
    board = TopBoard(k)
    out = []
    pos = 2
    for _ in range(q):
        op = data[pos]
        if op == b"1":
            board.add(int(data[pos + 1]))
            pos += 2
        elif op == b"2":
            board.remove(int(data[pos + 1]))
            pos += 2
        else:
            out.append(board.best_sum())
            pos += 1
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
