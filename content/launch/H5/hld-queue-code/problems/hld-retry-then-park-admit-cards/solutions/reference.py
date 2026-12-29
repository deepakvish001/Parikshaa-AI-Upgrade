import heapq


class Retrier:
    def __init__(self, first, cap, tries):
        self.first, self.cap, self.tries = first, cap, tries
        self.waiting = []    # a heap of (ready time, number, name)
        self.number = 0
        self.failed = {}
        self.dead = []

    def join(self, name, ready):
        self.number += 1
        heapq.heappush(self.waiting, (ready, self.number, name))

    def add(self, now, name):
        self.failed[name] = 0
        self.join(name, now)

    def take(self, now):
        if self.waiting and self.waiting[0][0] <= now:
            return heapq.heappop(self.waiting)[2]
        return None

    def result(self, now, name, what):
        if what == "ok":
            del self.failed[name]
            return
        self.failed[name] += 1
        k = self.failed[name]
        if what == "wrong" or k == self.tries:
            self.dead.append(name)
        else:
            self.join(name, now + min(self.cap, self.first * 2 ** (k - 1)))

    def parked(self):
        return list(self.dead)

    def again(self, now):
        for name in self.dead:
            self.failed[name] = 0
            self.join(name, now)
        self.dead = []


# ---- The program around your class. ----
def main():
    q = int(input())
    retrier = Retrier(*[int(x) for x in input().split()])
    out = []
    for _ in range(q - 1):
        words = input().split()
        kind, now = words[0], int(words[1])
        if kind == "add":
            retrier.add(now, words[2])
        elif kind == "take":
            name = retrier.take(now)
            if name is not None:
                out.append(name)
            print("try", "-" if name is None else name)
        elif kind == "parked":
            print("parked", " ".join(retrier.parked()) or "-")
        elif kind == "again":
            retrier.again(now)
        elif out:
            retrier.result(now, out.pop(0), kind)


main()
