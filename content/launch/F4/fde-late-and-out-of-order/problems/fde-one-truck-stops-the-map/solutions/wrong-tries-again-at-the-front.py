import sys
import json
from collections import deque


class Unreadable(Exception):
    pass


class Busy(Exception):
    pass


class Down(Exception):
    pass


KINDS = {"Unreadable": Unreadable, "Busy": Busy, "Down": Down, "KeyError": KeyError, "ValueError": ValueError}


class Map:
    """The map's side: it does with each message what the case says."""

    def __init__(self, plays):
        self.plays, self.used, self.done, self.calls = plays, {}, [], 0

    def handle(self, message):
        self.calls += 1
        if self.calls > 20000:
            sys.exit("more than 20000 calls: does your loop end?")
        name = message["id"]
        k = self.used.get(name, 0)
        self.used[name] = k + 1
        play = self.plays.get(name, ["ok"])
        word = play[min(k, len(play) - 1)]
        if word != "ok":
            raise KINDS[word](name)
        self.done.append(name)


def drain(queue, handle, max_tries):
    dead, tries = [], {}
    while queue:
        message = queue.popleft()
        name = message["id"]
        tries[name] = tries.get(name, 0) + 1
        try:
            handle(message)
        except Unreadable as e:
            dead.append({"message": message, "tries": tries[name], "reason": type(e).__name__})
        except Down:
            queue.appendleft(message)
            break
        except Exception as e:
            if tries[name] >= max_tries:
                dead.append({"message": message, "tries": tries[name], "reason": type(e).__name__})
            else:
                queue.appendleft(message)
    return dead


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        side, queue = Map(case["plays"]), deque(case["messages"])
        dead = drain(queue, side.handle, case["max_tries"])
        out = {"done": side.done, "dead": dead, "left": [m["id"] for m in queue], "calls": side.calls}
        print(json.dumps(out, sort_keys=True))


main()
