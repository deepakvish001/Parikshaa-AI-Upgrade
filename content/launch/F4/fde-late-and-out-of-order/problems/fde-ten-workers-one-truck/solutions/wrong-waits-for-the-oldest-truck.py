import sys
import heapq
import json
from collections import deque


class Dispatcher:
    def __init__(self):
        self.lines = {}
        self.busy = set()
        self.ready = []  # (id at the front, truck): free trucks with a line

    def add(self, message):
        truck = message["truck"]
        line = self.lines.setdefault(truck, deque())
        line.append(message)
        if len(line) == 1 and truck not in self.busy:
            heapq.heappush(self.ready, (message["id"], truck))

    def next(self):
        if not self.ready:
            return None
        if min(line[0]["id"] for line in self.lines.values() if line) < self.ready[0][0]:
            return None
        truck = heapq.heappop(self.ready)[1]
        self.busy.add(truck)
        return self.lines[truck].popleft()

    def done(self, message):
        truck = message["truck"]
        self.busy.discard(truck)
        if self.lines[truck]:
            heapq.heappush(self.ready, (self.lines[truck][0]["id"], truck))

    def failed(self, message):
        self.lines[message["truck"]].appendleft(message)
        self.done(message)


def play(workers, messages):
    """The workers' side: it keeps the clock and calls the dispatcher."""
    desk, running, starts = Dispatcher(), [], []
    left = [m[3] for m in messages]
    now, came, given = 0, 0, 0
    while running or came < len(messages):
        now = min(running[0][0] if running else 10**12, messages[came][0] if came < len(messages) else 10**12)
        while running and running[0][0] == now:
            _, _, message = heapq.heappop(running)
            i = message["id"] - 1
            left[i] -= 1
            desk.failed(message) if left[i] >= 0 else desk.done(message)
        while came < len(messages) and messages[came][0] == now:
            desk.add({"id": came + 1, "truck": messages[came][1]})
            came += 1
        while len(running) < workers:
            message = desk.next()
            if message is None:
                break
            given += 1
            if given > 200000:
                sys.exit("more than 200000 messages given out: is one given twice?")
            starts.append([now, message["id"]])
            heapq.heappush(running, (now + messages[message["id"] - 1][2], given, message))
    return {"starts": starts, "end": now}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(play(case["workers"], case["messages"]), sort_keys=True))


main()
