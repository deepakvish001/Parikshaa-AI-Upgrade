import sys
import heapq


class Desk:
    def __init__(self):
        self.live = {}
        self.heap = []
        self.mine = {}

    def run(self, words, stamp):
        kind = words[0]
        if kind == "ADD":
            token, owner, priority = int(words[1]), int(words[2]), int(words[3])
            if token in self.live:
                return "DUPLICATE"
            self.live[token] = [owner, priority, stamp, stamp]
            self.mine.setdefault(owner, []).append((token, stamp))
            heapq.heappush(self.heap, (-priority, stamp, token))  # viz: push
            return "OK"
        if kind == "CANCEL":
            return "OK" if self.live.pop(int(words[1]), None) else "MISSING"
        if kind == "BOOST":
            token = int(words[1])
            item = self.live.get(token)
            if item is None:
                return "MISSING"
            item[1] += int(words[2])
            item[2] = stamp
            heapq.heappush(self.heap, (-item[1], stamp, token))  # viz: boost
            return str(item[1])
        if kind == "SERVE":
            while self.heap:
                _, when, token = heapq.heappop(self.heap)  # viz: pop
                item = self.live.get(token)
                if item is not None and item[2] == when:
                    del self.live[token]
                    return str(token)
            return "EMPTY"
        removed = 0
        for token, born in self.mine.pop(int(words[1]), []):
            item = self.live.get(token)
            if item is not None and item[3] == born:
                del self.live[token]
                removed += 1
        return str(removed)


def main():
    lines = sys.stdin.read().split("\n")
    desk = Desk()
    print("\n".join(desk.run(lines[i].split(), i) for i in range(1, int(lines[0]) + 1)))


main()
