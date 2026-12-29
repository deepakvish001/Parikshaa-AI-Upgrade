class LeafDesk:
    def __init__(self, step, per, low, high, rest):
        self.step, self.per, self.low, self.high, self.rest = step, per, low, high, rest
        self.size = low
        self.grown = 0
        self.number = 0
        self.waiting = {}    # name -> (urgency, arrival, number)
        self.held = {}       # the same, for photos with a worker

    def add(self, now, name, urgency):
        self.number += 1
        self.waiting[name] = (urgency, now, self.number)

    def done(self, now, name):
        del self.held[name]

    def crash(self, now, name):
        self.size -= 1
        self.waiting[name] = self.held.pop(name)

    def tick(self, now):
        want = (len(self.waiting) + self.per - 1) // self.per
        want = min(self.high, max(self.low, want))
        if want > self.size:
            self.size = want
            self.grown = now

        def rank(name):
            urgency, arrival, number = self.waiting[name]
            return urgency + (now - arrival) // self.step, -number

        if self.size > want and now - self.grown >= self.rest:
            self.size = max(want, len(self.held))
        names = []
        while self.waiting and len(self.held) < self.size:
            name = max(self.waiting, key=rank)
            self.held[name] = self.waiting.pop(name)
            names.append(name)

        if self.size > want and now - self.grown >= self.rest:
            self.size = max(want, len(self.held))
        return self.size, names


# ---- The program around your class. ----
def main():
    q = int(input())
    desk = LeafDesk(*[int(x) for x in input().split()])
    held = []
    for _ in range(q - 1):
        words = input().split()
        kind, now = words[0], int(words[1])
        if kind == "add":
            desk.add(now, words[2], int(words[3]))
        elif kind == "tick":
            size, names = desk.tick(now)
            held.extend(names)
            print(size, " ".join(names) or "-")
        elif int(words[2]) <= len(held):
            name = held.pop(int(words[2]) - 1)
            (desk.done if kind == "done" else desk.crash)(now, name)


main()
