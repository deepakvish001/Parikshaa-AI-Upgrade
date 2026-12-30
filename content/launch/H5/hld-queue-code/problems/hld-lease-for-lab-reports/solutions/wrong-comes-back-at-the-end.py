class LeaseQueue:
    def __init__(self, lease):
        self.lease = lease
        self.line = []        # names in the order they were added
        self.free_from = {}   # name -> the time from which it may be lent
        self.latest = {}      # name -> the number of its latest take
        self.takes = 0

    def add(self, now, name):
        self.line.append(name)
        self.free_from[name] = now
        self.latest[name] = 0

    def take(self, now):
        for name in sorted(self.line, key=lambda x: self.free_from[x]):
            if self.free_from[name] <= now:
                self.takes += 1
                self.latest[name] = self.takes
                self.free_from[name] = now + self.lease
                return name, (name, self.takes)
        return None

    def good(self, now, receipt):
        name, number = receipt
        return self.latest.get(name) == number and now < self.free_from[name]

    def ack(self, now, receipt):
        if not self.good(now, receipt):
            return False
        name = receipt[0]
        self.line.remove(name)
        del self.free_from[name], self.latest[name]
        return True

    def extend(self, now, receipt):
        if not self.good(now, receipt):
            return False
        self.free_from[receipt[0]] = now + self.lease
        return True


# ---- The program around your class. ----
def main():
    q = int(input())
    queue = LeaseQueue(int(input()))
    receipts = {}
    for _ in range(q - 1):
        kind, now, x = input().split()
        now = int(now)
        if kind == "add":
            queue.add(now, x)
        elif kind == "take":
            got = queue.take(now)
            if got is None:
                print(x, "nothing")
            else:
                name, receipts[x] = got
                print(x, name)
        elif kind == "crash":
            receipts.pop(x, None)
        elif x in receipts:
            call = queue.ack if kind == "ack" else queue.extend
            print(x, "yes" if call(now, receipts[x]) else "no")


main()
