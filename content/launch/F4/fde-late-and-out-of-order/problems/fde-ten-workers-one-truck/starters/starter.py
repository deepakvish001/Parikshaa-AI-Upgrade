import sys
import heapq
import json
from collections import deque


class Dispatcher:
    def __init__(self):
        pass
    ~ def add(self, message):
        pass  # TODO
    ~ def next(self):
        return None  # TODO
    ~ def done(self, message):
        pass  # TODO
    ~ def failed(self, message):
        pass  # TODO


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
