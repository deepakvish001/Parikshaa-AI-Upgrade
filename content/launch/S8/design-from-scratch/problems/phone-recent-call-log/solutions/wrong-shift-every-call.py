import sys


class CallLog:
    def __init__(self, k):
        self.k = k
        self.items = [0] * k
        self.start = 0
        self.held = 0

    def add(self, number):
        place = (self.start + self.held) % self.k
        self.items[place] = number  # viz: save
        if self.held < self.k:
            self.held += 1
        else:
            for j in range(self.k - 1):
                self.items[j] = self.items[j + 1]
            self.items[self.k - 1] = number

    def at(self, i):
        if i > self.held:
            return -1  # viz: none
        place = (self.start + self.held - i) % self.k
        return self.items[place]  # viz: read

    def drop(self):
        if self.held == 0:
            return -1
        place = self.start
        number = self.items[place]
        self.start = (self.start + 1) % self.k
        self.held -= 1
        return number  # viz: out


def main():
    data = iter(sys.stdin.read().split())
    q, k = int(next(data)), int(next(data))
    log = CallLog(k)
    out = []
    for _ in range(q):
        op = next(data)
        if op == "add":
            log.add(int(next(data)))
        elif op == "at":
            out.append(log.at(int(next(data))))
        else:
            out.append(log.drop())
    print(*out, sep="\n")


main()
