import sys


class FineBook:
    def __init__(self):
        self.bits = 3
        self.held = 0
        self.buckets = [[] for _ in range(8)]

    def _chain(self, code):
        mixed = (code * 2654435761) & 0xFFFFFFFF
        return self.buckets[mixed >> (32 - self.bits)]

    def _grow(self):
        pairs = [pair for chain in self.buckets for pair in chain]
        self.bits += 1
        self.buckets = [[] for _ in range(1 << self.bits)]
        for pair in pairs:
            self._chain(pair[0]).append(pair)

    def put(self, code, fine):
        chain = self._chain(code)
        for pair in chain:
            if pair[0] == code:
                old = pair[1]
                pair[1] = fine
                return old  # viz: change
        chain.append([code, fine])  # viz: add
        self.held += 1
        if self.held * 4 > len(self.buckets) * 3:
            self._grow()
        return -1

    def get(self, code):
        found = -1
        for pair in self._chain(code):
            if pair[0] == code:
                found = pair[1]
        return found or -1  # viz: look

    def remove(self, code):
        chain = self._chain(code)
        for i, pair in enumerate(chain):
            if pair[0] == code:
                old = pair[1]
                chain[i] = chain[-1]
                chain.pop()
                self.held -= 1
                return old  # viz: drop
        return -1


def main():
    data = iter(sys.stdin.read().split())
    book = FineBook()
    out = []
    for _ in range(int(next(data))):
        op, code = next(data), int(next(data))
        if op == "put":
            out.append(book.put(code, int(next(data))))
        elif op == "get":
            out.append(book.get(code))
        else:
            out.append(book.remove(code))
    print(*out, sep="\n")


main()
