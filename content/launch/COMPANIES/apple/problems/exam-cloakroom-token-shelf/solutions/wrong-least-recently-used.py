import sys
import heapq


class Cloakroom:
    def __init__(self, size):
        self.size = size
        self.shelf = {}  # token -> (end, use, bag, d)
        self.order = []  # heap of (end, use, token), old entries stay until they reach the top
        self.use = 0

    def top(self):
        while self.order:
            end, use, token = self.order[0]
            entry = self.shelf.get(token)
            if entry is not None and entry[1] == use:
                return self.order[0]
            heapq.heappop(self.order)
        return None

    def clean(self, t):
        first = self.top()
        while first is not None and first[0] <= t:
            del self.shelf[first[2]]  # viz: gone
            heapq.heappop(self.order)
            first = self.top()

    def store(self, t, token, bag, d):
        self.use += 1
        self.shelf[token] = (t + d, self.use, bag, d)  # viz: store
        heapq.heappush(self.order, (t + d, self.use, token))

    def put(self, t, token, bag, d):
        # Return "OK" or "OUT x".
        self.clean(t)
        answer = "OK"
        if token not in self.shelf and len(self.shelf) == self.size:
            victim = min(self.shelf, key=lambda k: self.shelf[k][1])
            del self.shelf[victim]  # viz: out
            answer = "OUT %d" % victim
        self.store(t, token, bag, d)
        return answer

    def get(self, t, token):
        # Return the bag number as text, or "NONE".
        self.clean(t)
        if token not in self.shelf:
            return "NONE"
        _, _, bag, d = self.shelf[token]
        self.store(t, token, bag, d)
        return str(bag)

    def take(self, t, token):
        # Return the bag number as text, or "NONE".
        self.clean(t)
        if token not in self.shelf:
            return "NONE"
        return str(self.shelf.pop(token)[2])

    def count(self, t):
        self.clean(t)
        return len(self.shelf)


def main():
    data = sys.stdin.read().split()
    size, q = int(data[0]), int(data[1])
    room = Cloakroom(size)
    out = []
    at = 2
    for _ in range(q):
        op, t = data[at], int(data[at + 1])
        at += 2
        if op == "COUNT":
            out.append(str(room.count(t)))
        elif op == "PUT":
            out.append(room.put(t, int(data[at]), int(data[at + 1]), int(data[at + 2])))
            at += 3
        else:
            method = room.get if op == "GET" else room.take
            out.append(method(t, int(data[at])))
            at += 1
    print("\n".join(out))


main()
