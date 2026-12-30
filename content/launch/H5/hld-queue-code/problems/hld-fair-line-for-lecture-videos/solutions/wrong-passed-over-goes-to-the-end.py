from collections import deque


class FairLine:
    def __init__(self, cap):
        self.cap = cap
        self.circle = []     # customers with a video waiting, the next turn first
        self.queue = {}      # customer -> its waiting videos
        self.running = {}    # customer -> how many of its videos run now

    def join(self, customer):
        """Call it before a video goes into the queue: only an empty queue brings the customer in."""
        if not self.queue.setdefault(customer, deque()):
            self.circle.append(customer)

    def add(self, customer, video):
        self.join(customer)
        self.queue[customer].append(video)

    def take(self):
        for customer in list(self.circle):
            if self.running.get(customer, 0) >= self.cap:
                self.circle.remove(customer)
                self.circle.append(customer)
            else:
                self.circle.remove(customer)
                video = self.queue[customer].popleft()
                self.running[customer] = self.running.get(customer, 0) + 1
                if self.queue[customer]:
                    self.circle.append(customer)
                return customer, video
        return None

    def done(self, customer, video):
        self.running[customer] -= 1

    def crash(self, customer, video):
        self.running[customer] -= 1
        self.join(customer)
        self.queue[customer].appendleft(video)


# ---- The program around your class. ----
def main():
    q = int(input())
    line = FairLine(int(input()))
    given = {}
    for _ in range(q - 1):
        words = input().split()
        if words[0] == "add":
            line.add(words[1], words[2])
        elif words[0] == "take":
            got = line.take()
            if got is None:
                print(words[1], "nothing")
            else:
                given[words[1]] = got
                print(words[1], *got)
        elif words[1] in given:
            customer, video = given.pop(words[1])
            (line.done if words[0] == "done" else line.crash)(customer, video)


main()
